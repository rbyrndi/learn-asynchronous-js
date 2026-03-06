function makeCoffee(name) {
    return new Promise((resolve, reject) => {
        const estimationTime = 1000;
        let isSuccess = false;

        const inSecond = Math.ceil(estimationTime / 1000);
        console.log(`Mohon menunggu. Pramusaji sedang membuat kopi dalam ${inSecond} detik`);

        setTimeout(() => {
            // penentuan hasil dari proses asinkron
            const number = Math.random();
            if (number > 0.3) {
                isSuccess = true;
            }

            if (!isSuccess) {
                reject(new Error('Gagal Membuat kopi.'));
                return;
            }

            console.log('Pramusaji selesai membuat kopi.');
            resolve(name);
        }, estimationTime);
    });
}

function sendCoffee(name) {
    return new Promise((resolve, reject) => {
        const estimationTime = 1000;
        let isSuccess = false;

        console.log('Pramusaji sedang mengantarkan kopi pesanan');

        setTimeout(() => {
            // penentuan hasil dari proses asinkron
            const number = Math.random();
            if (number > 0.3) {
                isSuccess = true;
            }

            if (!isSuccess) {
                reject(new Error('Gagal Mengantarkan kopi.'));
                return;
            }

            console.log('Pramusaji sudah sampai ke meja.');
            resolve(name);
        }, estimationTime);
    });
}

const order = 'Kopi Espresso';

console.log(`Saya memesan ${order} di kafe`);

// makeCoffee(order)
//     .then(
//         (value) => {
//             return sendCoffee(value);
//         }, (error) => {
//             console.error(error.message);
//             throw error;
//         },
//     )
//     .then(
//         (value) => {
//             console.log(`Pramusaji memberikan ${value} pesanan`);
//             console.log(`Saya mendapatkan ${value} dan menghabiskannya`);
//         },
//         (error) => {
//             console.error(error.message);
//             throw error;
//         },
//     );


// atau bisa juga menggunakan catch
// makeCoffee(order)
//     .then((value) => {
//         return sendCoffee(value);
//     })
//     .then((value) => {
//         console.log(`Pramusaji memberikan ${value} pesanan.`);
//         console.log(`Saya mendapatkan ${value} dan menghabiskannya.`);
//     })
//     .catch((error) => {
//         console.log(error.message);
//     });

// contoh yang lebih enak dibaca
makeCoffee(order)
    .then((value) => {
        return sendCoffee(value); // <-- akan dilanjutkan ke then berikutnya.
    })
    .then((value) => {
        console.log(`Pramusaji memberikan ${value} pesanan.`);
        console.log(`Saya mendapatkan ${value} dan menghabiskannya.`);
    })
    .catch((error) => {
        console.log(error.message);
        throw error;
    });

