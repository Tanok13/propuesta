
( ()=> {
    'use strict'

    let contentModal;
    const asycData = async(uri, method, type, formData = null ) => {
        let result = '', params = {}
        // document.querySelector(`#spinnerGrid`).removeAttribute('style')
        if( method == 'GET' ) {
            params = {
                method: "GET",
                redirect: "follow",
                headers: {
                    // "X-CSRF-TOKEN": document.querySelector("#csrfToken").getAttribute("content"),
                    pragma: 'no-cache',
                    cache: 'reload',
                    'Cache-Control': 'no-cache',
                },
            };
        } else if (method == "POST") {
            params = {
                method: "POST",
                body: formData,
                headers: {
                    // 'Content-Type': 'application/json',
                    // 'Authorization': `Bearer ${token}`
                    // 'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
                    // "X-CSRF-TOKEN": document.querySelector("#csrfToken").getAttribute("content"),
                    pragma: 'no-cache',
                    cache: 'reload',
                    'Cache-Control': 'no-cache',
                },
            };
        } else if (method == "DELETE") {
            params = {
                method: "DELETE",
                body: formData,
                headers: {
                    // 'Content-Type': 'application/json',
                    // 'Authorization': `Bearer ${token}`
                    // 'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
                    // "X-CSRF-TOKEN": document.querySelector("#csrfToken").getAttribute("content"),
                    pragma: 'no-cache',
                    cache: 'reload',
                    'Cache-Control': 'no-cache',
                },
            };
        }

        const response = await fetch(uri, params);
        if (type == "json") result = await response.json();
        else result = await response.text();
        return result;
    };

    /** Función para optener las opciones del select INTERESADO EN */
    const getOptions = (category, typeService, idServicePrincipal = "") => {
        const interestedIn = contentModal.querySelector('#interestedIn');
        interestedIn.innerHTML = '';
        let frmData = new FormData();
        frmData.append('category', category);
        frmData.append('typeService', typeService);
        frmData.append('method', "getInfoServicesCat"); 
        asycData('/modules/mod_services_page/tmpl/model/Services.php', 'POST', 'json', frmData)
        .then( response => {
            if(response.status){
                const option = document.createElement(`option`); 
                    option.value = "";
                    option.selected = true;
                    option.disabled = true;
                    option.innerHTML = "Seleccionar";
                    interestedIn.appendChild(option);
                response.data.forEach(element => {
                    const { idService, idCategory, nameService } = element;
                    const option = document.createElement(`option`); 
                    if(typeService === "Especifico"){
                        if(idService === idServicePrincipal){
                            option.selected = true;
                            
                        }
                       
                        option.value = nameService;
                        option.innerHTML = nameService;
                    }else{
                        option.value = nameService;
                        option.innerHTML = nameService;
                    }   
                    interestedIn.appendChild(option);
                });
            }

           /*  response.forEach( (item, index) => {
                const { name } = item;
                index++;
                const option = document.createElement(`option`);
                option.value = index;
                option.innerHTML = name;
                interestedIn.appendChild(option);
            }); */
        })
        .catch( error => {
            console.log( error );
            Swal.fire({
                icon: 'error',
                title: 'Error al consultar datos',
                text: error,
                // showDenyButton: true,
                // showCancelButton: true,
                confirmButtonText: 'Aceptar',
                // denyButtonText: `Don't save`,
              });
        });
    }
    /*** Función para incluir el modal junto al formulario en la sección de
     * contacto del Home
     */
    const includeFormHome = (tmplForm) => {
        // Clonamos el modal completo en la sección de contacto del Home
        //if( document.querySelector(`.mod_contact`) ) {
            //const modContact = document.querySelector(`.mod_contact`);
            //const includeModal = modContact.querySelector(`#includeModal`);
            const includeModal = document.querySelector(`#includeModalServices`);
            //console.log(includeModal);
            includeModal.appendChild(tmplForm);
            setTimeout(() => contentModal = includeModal , 200);
        //}
    }

    /** Inicializar plugin intlTelInput
     * @param Element modalFormContact : modal donde se encuentra creado el formulario de contacto
    */
    const initialInputTel = (modalFormContact) => {
        const inputPhone = modalFormContact.querySelector(`input[type="tel"]`);
        setTimeout(() => {
            window.intlTelInput(inputPhone, {
                // allowDropdown: false,
                // autoHideDialCode: false,
                // autoPlaceholder: "off",
                // dropdownContainer: document.body,
                // excludeCountries: ["us"],
                // formatOnDisplay: false,
                // geoIpLookup: function(callback) {
                //   $.get("http://ipinfo.io", function() {}, "jsonp").always(function(resp) {
                //     var countryCode = (resp && resp.country) ? resp.country : "";
                //     callback(countryCode);
                //   });
                // },
                // hiddenInput: "full_number",
                // initialCountry: "auto",
                // localizedCountries: { 'de': 'Deutschland' },
                // nationalMode: false,
                // onlyCountries: ['us', 'gb', 'ch', 'ca', 'do'],
                // placeholderNumberType: "MOBILE",
                preferredCountries: ['mx', 'us'],
                // separateDialCode: true,
                utilsScript: "/modules/mod_contact/tmpl/plugin/js/utils.js",
            });
        }, 200);
    }

    /** Función para eliminar el mensaje de error del formulario de contacto
     * @param Element elementForm : Elemento a evaluar
     */
    const deleteMsgError = (elementForm) => {
        const contentEl = elementForm.parentElement;
        const idElementError = `${elementForm.id}Error`;
        if( contentEl.querySelector(`#${idElementError}`) ) {
            elementForm.classList.remove('is-invalid');
            const spanError = contentEl.querySelector(`#${idElementError}`);
            contentEl.removeChild(spanError);
        }
    }
    /** Crear un mensaje de error en cada elemento del formulario
     * @param Element elementForm : Elemento a evaluar
     */
    const createMsgError = (elementForm, band = "") => {
        const contentEl = elementForm.parentElement;
        const idElementError = `${elementForm.id}Error`;
        if( contentEl.querySelector(`#${idElementError}`) ) {
            elementForm.classList.remove('is-invalid');
            const spanError = contentEl.querySelector(`#${idElementError}`);
            contentEl.removeChild(spanError);
        }
        elementForm.classList.add('is-invalid');
        const spanError = document.createElement('span');
        spanError.id = idElementError;
        spanError.classList.add(`msg_error`);
        if(elementForm.id == "name")
        spanError.innerHTML = `Nombre requerido`;
        if(elementForm.id == "full_name")
        spanError.innerHTML = `Apellidos requeridos`;
        if(elementForm.id == "email")
        spanError.innerHTML = `Correo requerido`;
        if(elementForm.id == "phone_wa")
        spanError.innerHTML = `Numero de telefono requerido`;
        if(elementForm.id == "sector")
        spanError.innerHTML = `Seleccion de sector requerida`;
        if(elementForm.id == "interestedIn")
        spanError.innerHTML = `Seleccion de servicio de interes requerido`;

        if(band == "emailType"){
            if(elementForm.id == "email")
            spanError.innerHTML = `Favor de proporcionar un correo valido`;
        }

        contentEl.appendChild(spanError);

    }
    /** Función para validar y obtener datos del formulario */
    const validateFormService = () => {
        const formContactHome = document.querySelector(`#formContactHome`);
        const inputs = formContactHome.querySelectorAll(`input`);
        const stringValidatorEmail = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i;
        //console.log(inputs);
        const dataForm = new FormData();
        let errors = 0;
        inputs.forEach( input => {
            const idRequired = input.required;
            const inputVal = input.value;
            if( idRequired ) {
                if( inputVal.trim() == '' ) {
                    createMsgError(input);
                    errors++;
                }
                else {
                    deleteMsgError(input);
                    // dataForm[`${input.name}`] = inputVal;
                    dataForm.append(input.name, inputVal);
                }

                if(input.id == "email"){
                    if (stringValidatorEmail.test(input.value)) {
                        deleteMsgError(input) 
                    } else {
                        createMsgError(input, "emailType"); 
                        errors++;
                    }
                }
            }
        });
        
        const selects = formContactHome.querySelectorAll(`select`);
        selects.forEach( select => {
            const idRequired = select.required;
            const selectVal = select.value;
            if( idRequired ) {
                if( selectVal.trim() == '' || parseInt(selectVal.trim()) == 0 ) {
                    createMsgError(select);
                    errors++;
                }
                else {
                    deleteMsgError(select);
                    dataForm.append(select.name, selectVal);
                }
            }
        });

        let dataReturn = {};
        if( errors > 0 ) {
            dataReturn = { status: false, data: null }
        }
        if( errors == 0 ) {
            dataReturn = { status: true, data: dataForm }
        }

        return dataReturn;
    }

    /**
     * Funcion para resetear el dormulario al ser cerrado
     * @param {element} form elemento form padre
     */
    const resetForm = (form) => {
        const inputs = form.querySelectorAll(`input`);
        inputs.forEach(element => {
            deleteMsgError(element);
        });
        const selects = form.querySelectorAll(`select`);
        selects.forEach(element => {
            deleteMsgError(element);
        });
        form.reset();
    }


    const sendMail = (form) => {
        grecaptcha.ready(function() {
            
            grecaptcha.execute('6LeRmJsnAAAAAPS2pKsciM4VrvEckKlESimnAlhr', {action: 'formulario_pago'}).then(function(token) {
                // add token to form
                $('#formContactHome').prepend('<input type="hidden" name="g-recaptcha-response" value="' + token + '">');
                $.ajax({
                    data: {token: token},
                    url: '/modules/mod_services/tmpl/model/verificar_captcha.php',
                    dataType: "json",
                    type: 'POST',
                    beforeSend: function(){
                        console.log('Verificando reCaptcha');
                        document.querySelector(`.spinner`).style.display = "flex";
                        document.querySelector(`.spinner`).style.backgroundColor = "rgba(255, 255, 255, 0.79)";
                    },
                    success: function(result){
                        let path = window.location.origin;
                       // asycData(`http://carpey.test/templates/sass_pq/common/envioEmail/sendMail.php`,
                       asycData(`${path}/templates/unity/common/envioEmail/sendMail.php`,
                        `POST`, `json`, form)
                        .then((result) => {
                            
                            if(result.status_code == 200){
                                document.querySelector(`.spinner`).style.display = "none";
                                document.querySelector(`.form_btn-close`).click();
                                Swal.fire({
                                    icon: 'success',
                                    title: 'Correo enviado con exito',
                                    text: 'En la brevedad nos pondremos en contato contigo',
                                    confirmButtonText: 'Aceptar',
                                    customClass: { confirmButton: 'confirm-btn-alert' },
                                  });

                                document.querySelector(`.btn-close`).click();

                            }else{
                                document.querySelector(`.spinner`).style.display = "none";
                                Swal.fire({
                                    icon: 'error',
                                    title: 'Error al enviar el correo',
                                    text: 'Favor de recargar la pagina',
                                    confirmButtonText: 'Cerrar',
                                    customClass: { confirmButton: 'confirm-btn-alert' },
                                  });
                            }
                        }).catch((err) => {
                            
                        });

                    },error: function(){
                        document.querySelector(`.spinner`).style.display = "none";
                        
                        Swal.fire({
                            icon: 'error',
                            title: 'Recapcha',
                            text: 'Error al validar recapcha',
                            confirmButtonText: 'Cerrar',
                            customClass: { confirmButton: 'confirm-btn-alert' },
                          });

                        return false;

                    }
                });
            });
        });

        
    }
    


    window.addEventListener("load", function (event) {
        //cambiamos el id del boton de enviar para que no se ejecute 
        //los eventos del formulario de contato
        if(document.querySelector(`#btnSendContact`)){
            console.log(`si cambia de id`);
            document.querySelector(`#btnSendContact`).id = "btnSendRequireService";
        }
        if( document.querySelector(`#customForm`) ) {
            const customForm = document.querySelector(`#customForm`);
            // Clonamos el template del formulario
            const tmplForm = customForm.content.cloneNode(true);
            includeFormHome(tmplForm);
            
            //modificamos el id dl boton que envia el formulario
            if(document.querySelector(`#btnSendContact`)){
                document.querySelector(`#btnSendContact`).id = "btnSendRequireService";
            }
            // Incluir el formulario en el Home
            setTimeout(() => {
                const modalCustomFormContact = document.querySelector(`#modalCustomFormContact`);
                // Botón para activar modal desde el home
                //console.log(modalCustomFormContact)
                window.addEventListener("click", (e) => {
                    const idElement = e.target.id;
                    if(idElement.includes("btnModalServicesFrm_")){
                        const btnElement = document.querySelector(`#${idElement}`);
                        //console.log(btnElement.dataset);
                        const idCategory = btnElement.dataset.idcategory;
                        const idService = btnElement.dataset.idservice;
                        /* if( document.querySelector(`#${idElement}`) ) {
                            const btnFormContact = document.querySelector(`#${idElement}`);
                           
                            btnFormContact.addEventListener('click', e => { */
                                const main = document.querySelector('main');
                                main.style.zIndex = `1051`;
                                
                                modalCustomFormContact.classList.toggle('bgModal');
                                const mdlTitleForm = modalCustomFormContact.querySelector(`.modal_titleForm`);
                                let legentTitleModal = ``;

                                const contentForm = document.querySelector(`#formContactHome`);
                                if(document.querySelector(`#modalOrigin`)){
                                    document.querySelector(`#modalOrigin`).value="servicio";
                                }else{
                                    contentForm.insertAdjacentHTML("beforeend", `<input id="modalOrigin" name="modalOrigin" value="servicio" hidden readonly required>`);
                                }
                                

                                /* if(btnElement.dataset.title.includes(`Mtra`)){
                                    legentTitleModal = `Solicitar servicio a la ${btnElement.dataset.title}`
                                    getOptions(idCategory, "Maestra");
                                } else if(btnElement.dataset.title.includes(`Mtro`)){
                                    legentTitleModal = `Solicitar servicio al ${btnElement.dataset.title}`
                                    getOptions(idCategory, "Maestro");
                                } else { */
                                    legentTitleModal = `Solicitar servicio`;
                                    getOptions(idCategory, "Especifico", idService);
                                    console.log(`${idCategory}     -     ${idService}`);
                                /* } */ 
                                mdlTitleForm.innerHTML = legentTitleModal;
                                
                           /*  });
                        } */

                    }
                });

                

                initialInputTel(modalCustomFormContact);


                // Evento click para aceptar terminos y condiciones y aviso de privacidad
                if( document.querySelector(`#acceptTermAviso`) ) {
                   
                    const acceptTermAviso = document.querySelector(`#acceptTermAviso`);
                    acceptTermAviso.addEventListener('change', e => {
                        
                        if( document.querySelector(`#btnSendRequireService`) ) {
                            const btnSendRequireService = document.querySelector(`#btnSendRequireService`);
                            acceptTermAviso.checked ? btnSendRequireService.removeAttribute('disabled') 
                            : btnSendRequireService.setAttribute('disabled', true);
                        }
                    });
                }

                // Evento click para enviar correo
                if( document.querySelector(`#btnSendRequireService`) ) {
                    const btnSendRequireService = document.querySelector(`#btnSendRequireService`);
                    btnSendRequireService.addEventListener('click', e => {
                        const validationData = validateFormService();
                        const { status, data } = validationData;
                        const check = document.querySelector(`#acceptTermAviso`);
                        if(check.checked){
                            if( status ) {
                               
                                sendMail(data);
                               
                            }
                        }else{
                            Swal.fire({
                                icon: 'warning',
                                title: 'Aviso de privacidad',
                                text: 'Favor de aceptar los téminos del Aviso de privacidad.',
                                confirmButtonText: 'Entendido',
                                confirmButtonColor: '#01002f'
                            });
                        }
                    });
                }

                // Acciones para los botones de cerrar el modal
                const btnClose = modalCustomFormContact.querySelector(`.btn-close`);
                btnClose.addEventListener('click', e => {
                    const form = document.querySelector(`#formContactHome`); 
                    resetForm(form); 
                    const main = document.querySelector('main');
                    main.removeAttribute('style');
                    modalCustomFormContact.classList.toggle('bgModal');
                    document.querySelector(`#btnSendRequireService`).disabled = true;
                    setTimeout(() => main.style.padding = '0' , 200);

                });
                const formBtnClose = modalCustomFormContact.querySelector(`.form_btn-close`);
                formBtnClose.addEventListener('click', e => {
                    const form = document.querySelector(`#formContactHome`); 
                    resetForm(form); 
                    const main = document.querySelector('main');
                    main.removeAttribute('style');
                    modalCustomFormContact.classList.toggle('bgModal');
                    document.querySelector(`#btnSendRequireService`).disabled = true;
                    setTimeout(() => main.style.padding = '0' , 200);
                });
            }, 500);
        }
    });

})()