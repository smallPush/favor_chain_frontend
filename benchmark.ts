const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getAiLogs = async () => {
    await delay(300);
    return [{id: 1}];
};

const getRanking = async () => {
    await delay(500);
    return [{id: 1}];
};

async function sequential() {
    console.time("sequential");

    try {
        const latestLogs = await getAiLogs();
        // setLogs(latestLogs);
    } catch (e) {
        console.error("❌ Error fetching logs:", e);
    }

    try {
        const topUsers = await getRanking();
        // setLeaderboard(topUsers);
    } catch (e) {
        console.error("❌ Error fetching ranking:", e);
    }

    console.timeEnd("sequential");
}

async function concurrent() {
    console.time("concurrent");

    const [latestLogs, topUsers] = await Promise.all([
        getAiLogs().catch(e => { console.error("❌ Error fetching logs:", e); return []; }),
        getRanking().catch(e => { console.error("❌ Error fetching ranking:", e); return []; })
    ]);

    console.timeEnd("concurrent");
}

async function run() {
    console.log("Measuring Sequential:");
    await sequential();

    console.log("\nMeasuring Concurrent:");
    await concurrent();
}

run();
