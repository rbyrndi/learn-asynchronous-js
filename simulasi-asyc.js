function makeCoffee(){
    const estimationTime = 50000;

    const inSecond = Math.ceil(estimationTime / 1000);
    console.log(`Mohon menunggu. Pramusaji sedang membuat kopi dalam ${inSecond} detik`);

    setTimeout(() => {
    console.log('Pramusaji selesai membuat kopi. ');
    }, estimationTime);
}

console.log('Saya memesan kopi di kafe');

makeCoffee();

console.log('Pramusaji memberikan kopi pesanan');
console.log('Saya mendapatkan kopi dan menghabiskannya');
