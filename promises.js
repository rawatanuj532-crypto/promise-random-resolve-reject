let hey = new Promise((resolve, reject) => {

    let random = Math.random();
    if (random < 0.3) {
        setTimeout(() => {

            console.log("hey my name is ");
            resolve("Anuj");
        }, 3000);
    } else {

        setTimeout(() => {

            console.log("error404");
        }, 3000)


    }

})

hey.then((a) => {

    console.log(a);

}).catch((err) => {

    console.log(err)
})
