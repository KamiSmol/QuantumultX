/**
 * 通用请求体参数缓存脚本 (Quantumult X)
 * 仅在首次记录或参数变更时发送通知，并将变量格式输出到脚本日志。
 */

const STORE_KP = "sm_cache_kp";
const STORE_UT = "sm_cache_ut";

(function main() {
    try {
        const raw = $request && $request.body;
        if (!raw) {
            $done({});
            return;
        }

        const payload = JSON.parse(raw);
        const kp = typeof payload.kp === "string" ? payload.kp.trim() : "";
        const ut = typeof payload.ut === "string" ? payload.ut.trim() : "";

        if (!kp || !ut) {
            $done({});
            return;
        }

        const prevKp = $prefs.valueForKey(STORE_KP) || "";
        const prevUt = $prefs.valueForKey(STORE_UT) || "";

        if (kp === prevKp && ut === prevUt) {
            console.log("[SM] 参数未变化，跳过提醒。");
            $done({});
            return;
        }

        $prefs.setValueForKey(kp, STORE_KP);
        $prefs.setValueForKey(ut, STORE_UT);

        const isChanged = Boolean(prevKp || prevUt);
        const subtitle = isChanged ? "参数已变更，请同步更新变量" : "新参数已记录，请在日志复制";
        const message = `SM_KP=${kp}\nSM_UT=${ut}`;

        console.log("========== SM 参数同步 ==========");
        console.log("SM_KP=" + kp);
        console.log("SM_UT=" + ut);
        console.log("SM_ACCOUNTS=账号1#" + kp + "#" + ut);
        console.log("=================================");

        $notify("配置参数同步", subtitle, message);
    } catch (err) {
        console.log("[SM] 解析跳过: " + err);
    }

    $done({});
})();
