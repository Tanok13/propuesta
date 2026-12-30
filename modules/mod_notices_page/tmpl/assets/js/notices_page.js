(() => {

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


    const getNotices = (items) => {
        let data = new FormData();
        data.append("method", "getNotices");
        data.append("items", items);
        asyncData(`/modules/mod_notices_page/tmpl/model/noticesPage.php`, `POST`, data)
        .then((result) => {
            if(result.status){
                let path = window.location.origin;
                
                let cardsNotices = ``;
                result.data.forEach(element => {
                    cardsNotices += `
                    <a href="/index.php/noticia-detalle?noticia=${element.id}">
                        <div class="notices-info-item" style="background-image: url('${path}/${element.image}');">
                            <div class="notices-info-item-back">
                                <div class="title-notice"> 
                                    <p>
                                        ${element.title}
                                    </p>
                                    
                                </div>
                                <div class="author-notice">
                                    <span>${element.author}</span><br>
                                    <span>${element.date}</span>
                                </div>
                            </div>
                        </div>
                    </a>
                    `;
                });

                document.querySelector(`.notices-info`).innerHTML = cardsNotices;
                //console.log(` ${sessionStorage.getItem("items")}   `)
                if(result.data.length < sessionStorage.getItem("items")){
                    document.querySelector(`#btnVerMas`).style.display = `none`;
                }else{
                    //document.querySelector(`#btnVerMas`).style.display = `none`;
                }
            }else{
                console.error(result)
            }
        }).catch((err) => {
            console.error(err);
        });
    }


    const btnViewItems = document.querySelector(`#btnVerMas`);
    btnViewItems.addEventListener('click', (e) => {

        if(sessionStorage.getItem("items")){
            let newCont = parseInt(sessionStorage.getItem("items")) + 4;
            sessionStorage.setItem("items", newCont);
            
            getNotices(newCont);
        }else{
            getNotices(4);
        }

    })  ;


    getNotices(4);
    sessionStorage.setItem(`items`, 4);

})();