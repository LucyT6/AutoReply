import { describe, expect, it } from "vitest";
import { matches } from "../src/comments";
import { dmWords } from "../src/graph";

const KW = "申請,申请,資源,资源";

describe("Chinese keyword matching", () => {
  it.each(["申請", "申請！", "申請🙏", "我要申請", "申請謝謝", "想要申請書", "求資源", "我想要資源～", "资源感谢"])("matches %s", (c) => {
    expect(matches(KW, c)).toBe(true);
  });
  it.each(["謝謝分享", "申 請", ""])("does not match %j", (c) => {
    expect(matches(KW, c)).toBe(false);
  });
  it("finds a latin keyword next to Chinese", () => {
    expect(matches("APP", "求APP")).toBe(true);
    expect(matches("app", "APP謝謝")).toBe(true);
  });
  it("keeps whole-word matching for latin keywords", () => {
    expect(matches("APP", "happy")).toBe(false);
    expect(matches("APP", "apps")).toBe(false);
  });
  it("handles mixed keywords", () => {
    expect(matches("4步", "想學4步教學")).toBe(true);
    expect(matches("AI工具", "求 ai工具！")).toBe(true);
  });
  it("accepts full-width separators", () => {
    expect(matches("申請，資源、清單", "求清單")).toBe(true);
    expect(dmWords([{ source: "dm", keyword: "申請，資源、清單", media_id: null, public_reply: null }])).toEqual(["申請", "資源", "清單"]);
  });
});
