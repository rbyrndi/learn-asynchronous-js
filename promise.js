function promiseExecutor(resolve, reject) {
    setTimeout(() => {
        console.log('Melakukan sesuatu sebelum promise diselesaikan');

        // penentuan hasil dari proses asinkron
        const number = Math.random();

        // nilai fulfillment dari promise
        if (number > 0.5) {
            resolve('Youd did it!');
        }

        else {
            reject('Sorry, Something went wrong!');
        }
    }, 2000);
}

function doSomething() {
    return new Promise(promiseExecutor);
}

function onFulfilled(doSomethingData) {
    console.log(doSomethingData);
}

function onRejected(doSomethingError) {
    console.log(doSomethingError);
}

doSomething().then(onFulfilled, onRejected);