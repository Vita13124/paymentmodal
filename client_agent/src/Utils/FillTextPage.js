import ServerService from "../Merchants/service/ServerService";
export async function fillTextPage(page,store){
    const data = (await ServerService.get_texts(page,true)).data
    if (!(data.status === 1)){
        return []
    }

    const texts_data = data.texts
    if (!store.user.lang && !localStorage.getItem("lang")){
        localStorage.setItem("lang","ru")
    }
    const lang_id = store.user.lang?store.user.lang:localStorage.getItem("lang");
    let dataLangs = {}
    store.print(texts_data)
    for (let text_data of texts_data){
        dataLangs[text_data.id_text] = text_data[lang_id]
        // const elements = document.querySelectorAll(`[data-lang=${text_data.id_text}]`);
        // for (let element of elements){
        //     element.innerHTML = text_data["ru"]
        // }
    }
    store.setDataLang(dataLangs)
    // Функция для поиска всех div внутри JSX компонента и извлечения их innerHTML


// Пример использования функции




}