const express = require('express')
const cors = require("cors");
const app = express()
const port = 8520
// app.use(cors());
const DIRECTORIO_PERMITIDO_CORS = "http://localhost:9633/";
app.use(cors({
    origin: DIRECTORIO_PERMITIDO_CORS
}));

/*Habilitar express.json*/
app.use(express.json({ extended: true }));
app.use(express.urlencoded({ extended: true }));

app.get('/directory/search_person.json', async (req, res) => {

    const pin = req.query.pin;

    const dataAuth = [

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "25897846",
                    "pin_str": "V-25897846",
                    "fullname": "LUIS FERNANDO MILA DE LA ROCA GONZALEZ",
                    "shortname": "LUIS F. MILA D.",
                    "firstnames": "LUIS FERNANDO",
                    "lastnames": "MILA DE LA ROCA GONZALEZ",
                    "sex": "M",
                    "sex_str": "Masculino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "25897847",
                    "pin_str": "V-25897847",
                    "fullname": "Jose FERNANDO MILA DE LA ROCA GONZALEZ",
                    "shortname": "Jose F. MILA D.",
                    "firstnames": "JOSE FERNANDO",
                    "lastnames": "MILA GONZALEZ",
                    "sex": "M",
                    "sex_str": "Masculino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "25897848",
                    "pin_str": "V-25897848",
                    "fullname": "MARCO FERNANDO MILA DE LA ROCA GONZALEZ",
                    "shortname": "MARCO F. MILA D.",
                    "firstnames": "MARCO FERNANDO",
                    "lastnames": "SANCHEZ GONZALEZ",
                    "sex": "M",
                    "sex_str": "Masculino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "13478521",
                    "pin_str": "V-13478521",
                    "fullname": "Jose Carlos Martines GONZALEZ",
                    "shortname": "Jose C. Martines G.",
                    "firstnames": "Jose Carlos",
                    "lastnames": "Martines GONZALEZ",
                    "sex": "M",
                    "sex_str": "Masculino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "12589654",
                    "pin_str": "V-12589654",
                    "fullname": "Maria Josefa Mata GONZALEZ",
                    "shortname": "Maria J. Mata G.",
                    "firstnames": "Maria Josefa",
                    "lastnames": "Mata GONZALEZ",
                    "sex": "F",
                    "sex_str": "Femenino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "14123654",
                    "pin_str": "V-14123654",
                    "fullname": "Jonny Thomas Delgado Toledo",
                    "shortname": "Jonny T. Delgado T.",
                    "firstnames": "Jonny Thomas",
                    "lastnames": "Delgado Toledo",
                    "sex": "M",
                    "sex_str": "Masculino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "13258951",
                    "pin_str": "V-13258951",
                    "fullname": "Mercedes Elina Sanches GONZALEZ",
                    "shortname": "Mercedes E. Sanches G.",
                    "firstnames": "Mercedes Elina",
                    "lastnames": "Sanches GONZALEZ",
                    "sex": "F",
                    "sex_str": "Femenino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "13258952",
                    "pin_str": "V-13258952",
                    "fullname": "Mercedes Elina Sanches GONZALEZ",
                    "shortname": "Mercedes E. Sanches G.",
                    "firstnames": "Mercedes Elina",
                    "lastnames": "Sanches GONZALEZ",
                    "sex": "F",
                    "sex_str": "Femenino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "13258953",
                    "pin_str": "V-13258953",
                    "fullname": "Mercedes Elina Sanches GONZALEZ",
                    "shortname": "Mercedes E. Sanches G.",
                    "firstnames": "Mercedes Elina",
                    "lastnames": "Sanches GONZALEZ",
                    "sex": "F",
                    "sex_str": "Femenino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "13258954",
                    "pin_str": "V-13258954",
                    "fullname": "Mercedes Elina Sanches GONZALEZ",
                    "shortname": "Mercedes E. Sanches G.",
                    "firstnames": "Mercedes Elina",
                    "lastnames": "Sanches GONZALEZ",
                    "sex": "F",
                    "sex_str": "Femenino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

        {
            "data": [
                {
                    "profile_id": "12369",
                    "profile_id_str": "012369",
                    "customcode": "1001701236919",
                    "nationality": "V",
                    "nationality_str": "Venezolano",
                    "pin": "13258955",
                    "pin_str": "V-13258955",
                    "fullname": "Mercedes Elina Sanches GONZALEZ",
                    "shortname": "Mercedes E. Sanches G.",
                    "firstnames": "Mercedes Elina",
                    "lastnames": "Sanches GONZALEZ",
                    "sex": "F",
                    "sex_str": "Femenino",
                    "type": "1",
                    "type_str": [
                        "Estudiante"
                    ],
                    "profile_image_url": "http://api.uptos.edu.ve/directory/images/c86038fe04bc7097e218b4fd6b767f4b_20220615121632.jpg",
                    "status": "1",
                    "status_str": "Activo",
                    "create": "2016-03-03 18:01:22.60678",
                    "create_str": "jue 03 mar 2016, 18:01pm",
                    "last_update": "2022-12-06 12:46:21.262702",
                    "last_update_str": "mar 06 dic 2022, 12:46pm",
                    "home": "1",
                    "additional": "INGENIERIA EN INFORMÁTICA",
                    "ldap_account": ""
                }
            ]
        },

    ]

    const validarUsuario = () => {

        let uuu = 0;

        for (const iterator of dataAuth) {

            if (pin == iterator.data[0].pin) {
                uuu = [iterator];

                // console.log(iterator.pin)
            }
            // console.log(iterator.data[0].pin)

        }

        if (uuu === 0) {

            return { mensaje: "Cedula no existe" };

        } else {

            return uuu;

        }

    }

    const resp = await validarUsuario();

    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(resp));

})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
