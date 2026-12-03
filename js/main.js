import { toast } from "./components/toast.js";

const searchForm = document.querySelector("#search-form");

const cityInput = document.querySelector("#city-input");

const searchResults = document.querySelector("#search-results");

const statusMessage = document.querySelector("#status-message");
console.log(searchForm, cityInput, searchResults, statusMessage);

searchForm.addEventListener("submit", (event) =>{
    event.preventDefault();
    const city = cityInput.value.trim();
    console.log(city);

    if( city === ""){
        toast.message("O nome da cidade deve ser informado para fazer a pesquisa", "warning");
        return;
    }


})