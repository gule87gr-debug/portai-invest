import { assertEquals, assert } from "https://deno.land/std@0.224.0/assert/mod.ts";

// Only run against an explicitly supplied, fresh temporary test account.
const token = Deno.env.get("PORTAI_TRIAL_TEST_TOKEN");
const userId = Deno.env.get("PORTAI_TRIAL_TEST_USER_ID");
const base = Deno.env.get("SUPABASE_URL");
const key = Deno.env.get("SUPABASE_ANON_KEY");
const enabled = !!token && !!userId && !!base && !!key;

async function request(path: string, method: string, body?: unknown) {
  if (!token || !base || !key) throw new Error("Temporary test account required");
  const response = await fetch(`${base}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, apikey: key, "Content-Type": "application/json", Prefer: "return=representation" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const text = await response.text();
  return { status: response.status, data: text ? JSON.parse(text) : null };
}

Deno.test({
  name: "trial activation is seven days and a second activation cannot extend it",
  ignore: !enabled,
  fn: async () => {
    const first = await request("/functions/v1/manage-trial", "POST", { action: "activate" });
    assertEquals(first.status, 200);
    assertEquals(first.data.ok, true);
    assertEquals(Date.parse(first.data.trial_end_date) - Date.parse(first.data.trial_start_date), 7 * 24 * 60 * 60 * 1000);
    const second = await request("/functions/v1/manage-trial", "POST", { action: "activate" });
    assertEquals(second.status, 200);
    assertEquals(second.data.alreadyUsed, true);
    const settings = await request(`/rest/v1/user_settings?user_id=eq.${userId}&select=trial_end_date`, "GET");
    assertEquals(Date.parse(settings.data[0].trial_end_date), Date.parse(first.data.trial_end_date));
  },
});

Deno.test({
  name: "a used trial cannot be reset through direct account settings edits",
  ignore: !enabled,
  fn: async () => {
    const result = await request(`/rest/v1/user_settings?user_id=eq.${userId}`, "PATCH", { trial_used: false });
    assertEquals(result.status, 403);
    assertEquals(result.data.code, "42501");
  },
});

Deno.test({
  name: "deleting a used trial's settings cannot reset its eligibility",
  ignore: !enabled,
  fn: async () => {
    const result = await request(`/rest/v1/user_settings?user_id=eq.${userId}`, "DELETE");
    assertEquals(result.status, 403);
    assertEquals(result.data.code, "42501");
  },
});

Deno.test({
  name: "an active trial cannot be expired early through the server action",
  ignore: !enabled,
  fn: async () => {
    const result = await request("/functions/v1/manage-trial", "POST", { action: "expire" });
    assertEquals(result.status, 200);
    assertEquals(result.data.ok, false);
    const settings = await request(`/rest/v1/user_settings?user_id=eq.${userId}&select=pro_trial_active`, "GET");
    assert(settings.data[0].pro_trial_active);
  },
});