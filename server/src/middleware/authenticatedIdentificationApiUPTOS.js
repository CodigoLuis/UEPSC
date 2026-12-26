const axios = require('axios');

module.exports = async function (req, res, next) {

    let theURL = "Aqui estara la ruta donde me conectare";

    if(process.env.OPTION_API == 0) {
        theURL = 'http://localhost:8520';
    }

    if(process.env.OPTION_API == 1) {
        theURL = process.env.API_UPTOS_SERVER_URL;
    }
    

    const thePin = () => {

        if (!!req.query.pin) {
            return req.query.pin;
        }

        if (!!req.body.pin) {
            return req.body.pin;
        }

    }

    const pin = await thePin();

    axios.get(theURL+process.env.API_UPTOS_POINT_PERSON, { params: { pin: pin, token: '123' }, timeout: 8000 })
        .then(function (response) {

            // console.log(response.data[0].data[0])

            if (response.data[0].data[0].pin) {

                req.authenticatedIdentificationUPTOS = response.data[0].data[0];
                next();

            } else {

                req.authenticatedIdentificationUPTOS = "404";
                next();

            }

        })
        .catch(function (error) {
            console.log(error);
            req.authenticatedIdentificationUPTOS = "500";
            next();
        })

}