function makeCoffee(name, callback) {
    const estimationTime = 5000;
    let isSuccess = false;

    const inSecond = Math.ceil(estimationTime / 1000);
    console.log(`Mohon menunggu. Pramusaji sedang membuat kopi dalam ${inSecond} detik`);

    setTimeout(() => {
        // penentuan hasil dari proses asinkron
        const number = Math.random();
        if (number > 0.3){
            isSuccess = true;
        }

        if(!isSuccess){
            callback(new Error('Gagal Membuat kppi.'), null);
            return;
        }

        console.log('Pramusaji selesai membuat kopi.');
        callback(null, name);
    }, estimationTime);
}

function sendCoffee(name, callback) {
    const estimationTime = 2000;
    let isSuccess = false;

    console.log('Pramusaji sedang mengantarkan kopi pesanan');

    setTimeout(() => {
        // penentuan hasil dari proses asinkron
        const number = Math.random();
        if (number > 0.3){
            isSuccess = true;
        }

        if(!isSuccess){
            callback(new Error('Gagal Mengantarkan kppi.'), null);
            return;
        }

        console.log('Pramusaji sudah sampai ke meja.');
        callback(null, name);
    }, estimationTime);
}

const order = 'Kopi Espresso';

console.log(`Saya memesan ${order} di kafe`);

makeCoffee(order, (makeCoffeeError, makeCoffeeData) => {
    if (makeCoffeeError){
        // apa yang dilakukan ketika error
        console.error(makeCoffeeError);
        return;
    }


sendCoffee(makeCoffeeData, (sendCoffeeError, sendCoffeeData) => {
    if (sendCoffeeError){
        console.error(sendCoffeeError);
        return;
    }

    console.log(`Pramusaji memberikan ${sendCoffeeData} pesanan`);
    console.log(`Saya mendapatkan ${sendCoffeeData} dan menghabiskannya`);

});
});

