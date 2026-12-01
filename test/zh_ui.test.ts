import { describe, expect, it } from "vitest";
import { ZH_JS, withZh } from "../src/zh_ui";

const { text } = new Function(`return ${ZH_JS}`)() as { text: (s: string) => string };

describe("Chinese console", () => {
  it("translates exact strings and keeps the surrounding space", () => {
    expect(text("Inbox")).toBe("收件匣");
    expect(text("User comments on specific Post or Reel ")).toBe("有人在指定貼文或 Reel 留言 ");
    expect(text(" and comment contains ")).toBe(" ，且留言包含 ");
    expect(text("  Set Live ")).toBe("  啟用 ");
    expect(text("Why didn't a DM send?")).toBe("為什麼私訊沒送出？");
  });
  it("translates patterns, and leaves people's own words alone", () => {
    expect(text("756 conversations")).toBe("756 個對話");
    expect(text("2 days ago")).toBe("2 天前");
    expect(text("Dec 1")).toBe("12月1日");
    expect(text("Send Message #2: add some text.")).toBe("傳送訊息 #2：請輸入文字。");
    expect(text("嗨嗨～謝謝你的留言")).toBe("嗨嗨～謝謝你的留言");
    expect(text("can you help with my channel")).toBe("can you help with my channel");
    expect(text("constructor")).toBe("constructor");
  });
  it("adds the script to console and login pages only", async () => {
    const html = () => new Response("<html><head></head><body></body></html>", { headers: { "Content-Type": "text/html" } });
    const on = async (path: string) => (await (await withZh(new Request(`https://x.test${path}`), html())).text()).includes("/zh.js");
    expect(await on("/admin/inbox")).toBe(true);
    expect(await on("/login")).toBe(true);
    expect(await on("/privacy")).toBe(false);
  });
});
