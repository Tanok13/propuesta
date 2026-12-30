(()=>{

    /**
     * @author Osgual Velazquez
     * @date 08/08/2023
     */

    $(document).ready(function() {
        $('#typeFilter').multiselect();
        getListServices();
        sessionStorage.setItem("numItems", 6);
    });

    /**
     **Funcion encargada de ejecutar una peticion al servidor
     * @param {string} url direccion 
     * @param {string} method tipo de metodo post o get
     * @param {object} formData objeto FormData que contiene los parametros a enviar
     * @returns json que contiene la respuesta del serividor
    */
    const asyncData = async (url, method, formData) => {
        let options = [];
        if(method == "GET"){
            options = {method: "GET"};
        }else {
            options = { method: "POST", body: formData };
        } 
        const response = await fetch(url, options)
        return await response.json();
    } 


    /**
    **Funcion encargada de obtener los servicios que coincidan con los filtros aplicados
    * @param {string} selectFilter tipo de filtro del select
    * @param {string} inputFilter texto del input de filtro
    * ?usado en filtros input, select, button
    */
    getServicesFilter = (selectFilter, inputFilter, statusBtn = "", limit = 0,origin = "") => {
        let frmData = new FormData();
        frmData.append('select', selectFilter);
        frmData.append('input', inputFilter);
        frmData.append('method', 'getFilters');
        if(limit != 0) {
            frmData.append('limit', limit);
        }else{
            frmData.append('limit', "not_limit");
        }
        
        
        asyncData(`../../modules/mod_services_page/tmpl/model/Services.php`, `POST`, frmData)
        .then((result) => {
            if(result.status){
                let cardService = ``;
                if(result.data.length > 0){

                
                    result.data.forEach((element, index) => {
                        if(element.nameService.includes("Mtra") || element.nameService.includes("Mtro")){

                        }else{
                            // Generar un timestamp actual
                            let timestamp = new Date().getTime();
                            let imgService = "";
                            if(element.poster != "" && element.poster != null){
                                imgService = `/images/services/${element.poster}?timestamp=${timestamp}`;
                            }else{
                                imgService = `/modules/mod_services_page/tmpl/assets/img/bg_card.png`;
                            }

                            let description = "";
                            if(element.descriptionService != "" && element.descriptionService != null){
                                description = `${element.descriptionService}<button class="show-info-service" 
                                id="btnShowMoreService_${index}" data-detail='${element.descriptionServiceComplete}'>MAS INFO</button>`
                            }else{
                                description = "";
                            }

                             cardService += `
                            <div class="card-service flex">
                                <div class="card-service-image">
                                    <img src="${imgService}" alt="">
                                </div>
                                <div class="card-service-info flex">
                                    <div class="card-service-info-title"> 
                                        ${element.nameService}
                                    </div>
                                    <div class="card-service-info-description"> 
                                        ${description}
                                    </div>
                                    <div class="card-service-info-button">
                                        <button id="btnModalServicesFrm_${index+1}" data-idservice="${element.idService}" data-idCategory="${element.idCategory}" 
                                        data-title="${element.nameService}" class="btnFormService${index + 1}" data-numModal="${index+1}"  
                                        data-bs-toggle="modal" data-bs-target="#modalCustomFormContact">Solicitar servicio</button>
                                    </div>
                                </div>
                            </div> `;
                        }
                       
                    });

                
                    document.querySelector(`#contentCardsServices`).innerHTML = cardService;
                    if(origin === "init"){
                        
                        if(sessionStorage.getItem("numItems")){  
                            if(result.data.length < parseInt(sessionStorage.getItem("numItems"))){ 
                                document.querySelector(`#btnShowItems`).style.display = "none";
                            }
                        }
                    }

                }else{
                    document.querySelector(`#contentCardsServices`).innerHTML = `<h5>No se han encontrado resultados para tu búsqueda.</h5>`;
                }

            }else{
                console.error(result);
            }
        }).catch((err) => {
            console.error(err);
        });
    }

    /**
     * *Obtener todas las categorias con sus servicios
     *? Para el llenado de multiselect
     */
    const getListServices = () => {
        asyncData(`../../modules/mod_services_page/tmpl/model/Services.php`, `GET`)
        .then((result) => {
            if(result.status){
                //Creamos la estructura del multiselect
                let categories = ``;
                let select = `<select id="typeFilter" class="input-select" multiple="multiple">`;
                let options = ``;
                    result.data.forEach((element, index) => { 
                        categories += `<option value="${element.idCategory}">${element.nameCategory}</option>` 
                    });
                    select += `${categories}</select>`;
                
                //seteamos la estructura de todo el multiselect al div que lo contendra    
                document.querySelector(`#contentSelect`).innerHTML = select;

                const inputSearch = document.querySelector(`#txtSearch`);

                //inicializamos el componente multiselect
                $('#typeFilter').multiselect({
                    nonSelectedText: 'FILTRAR POR', 
                    onChange: function(option, checked, select) {
                        const selectedFilter = [...$("#typeFilter :selected")].map(e => e.value);
                        if(selectedFilter != ""){ 
                            //alert(`se ejecuta esta parte de la aplicacion`)
                            getServicesFilter(selectedFilter,inputSearch.value,'', 6, "init");
                            document.querySelector(`#btnShowItems`).style.display = "none";
                        }else{ 
                            getServicesFilter(selectedFilter,inputSearch.value, 'Activo', 6, "init");
                            document.querySelector(`#btnShowItems`).style.display = "block";
                            sessionStorage.setItem("numItems", 6);
                        }   
                    } 
                });
                

               
            }else{
                console.error(result.data);
            }
        }).catch((err) => {
            
        });
    }

    /**
     * *Evento de enter en inputfilter
     */
    const inputSearch = document.querySelector(`#txtSearch`);
    inputSearch.addEventListener('keyup', (event) => {
        if(event.keyCode === 13){  
            const selectedFilter = [...$("#typeFilter :selected")].map(e => e.value);
            if(selectedFilter == "" && inputSearch.value == ""){
                
                getServicesFilter(selectedFilter, inputSearch.value, "activo", 6, "init"); 
                sessionStorage.setItem("numItems", 6)
                document.querySelector(`#btnShowItems`).style.display = "block";
            }else{
                document.querySelector(`#btnShowItems`).style.display = "none";
                getServicesFilter(selectedFilter, inputSearch.value); 
            }
            
        }
    });

    const btnShowServices = document.querySelector(`#btnShowItems`);
    btnShowServices.addEventListener('click', () => {
        if(sessionStorage.getItem("numItems")){
            let newCont = parseInt(sessionStorage.getItem("numItems")) + 4;
            sessionStorage.setItem("numItems", newCont);
            getServicesFilter("","","",newCont,"init")
        }
    });

    const btnSearhcIcon = document.querySelector(`#btnSearchInputDesktop`);
    btnSearhcIcon.addEventListener(`click`, (e) => {
        const selectedFilter = [...$("#typeFilter :selected")].map(e => e.value);
            if(selectedFilter == "" && inputSearch.value == ""){
                
                getServicesFilter(selectedFilter, inputSearch.value, "activo", 6, "init"); 
                sessionStorage.setItem("numItems", 6)
                document.querySelector(`#btnShowItems`).style.display = "block";
            }else{
                document.querySelector(`#btnShowItems`).style.display = "none";
                getServicesFilter(selectedFilter, inputSearch.value); 
            }
    })


    /**
     * *Funcion que solo permite escribir numeros e un input text
     * @param {Event} e evento change
     * @returns keys validos
     */
    const validateTel = (e) => {
        let key = e.charCode;
        return key >= 48 && key <= 57;
    }

    
    window.addEventListener('keypress', (e) => {
        const idElement = e.target.id;
        if(idElement == "phone_wa"){
            if (!validateTel(e)){
                e.preventDefault();
            }
        }

        
    });

    window.addEventListener('click', (e) => {
        const idElement = e.target.id; 
        if(idElement.includes("btnShowMoreService_")){
            document.querySelector(`#btnModalServiceDetail`).click();
            const element = document.querySelector(`#${idElement}`); 
            document.querySelector(`.content-service-info`).innerHTML = element.dataset.detail;
            document.querySelector(".modal-backdrop").style.display = "none";
            document.querySelector(`#staticBackdrop`).style.background = "#000000c2";
            const main = document.querySelector('main');
            main.style.zIndex = `1051`;
        }
    });


     // Acciones para los botones de cerrar el modal
     const modalShowMore = document.querySelector(`#staticBackdrop`);
     const btnClose = modalShowMore.querySelector(`#btnClosedModal`);
     btnClose.addEventListener('click', e => {
        
         const main = document.querySelector('main');
         main.removeAttribute('style');
         

     });
     const formBtnClose = modalShowMore.querySelector(`#btnCerrarModal`);
     formBtnClose.addEventListener('click', e => {
        
         const main = document.querySelector('main');
         main.removeAttribute('style');
         
        
     });


    getServicesFilter("","","",6,"init")
    
   
    

})()

