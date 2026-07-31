const tabs = document.querySelectorAll(".tabs a");
const contents = document.querySelectorAll(".tab-content");


tabs.forEach(tab => {

    tab.addEventListener("click", (e) => {

        e.preventDefault();


        tabs.forEach(item => {
            item.classList.remove("active");
        });


        contents.forEach(item => {
            item.classList.remove("active");
        });


        tab.classList.add("active");


        const tabId = tab.dataset.tab;


        document
            .getElementById(tabId)
            .classList.add("active");

    });

});