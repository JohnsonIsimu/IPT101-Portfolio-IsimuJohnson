console.log("1. [Sync] Taking customers A order..");
console.log("2. [Sync] Preparing customers A coffee..");
setTimeout(() => {
    console.log("4. [Async] Taking customers B order right away..");

}, 5000);
console.log("3. [Sync] Taking customers B order right away..");

