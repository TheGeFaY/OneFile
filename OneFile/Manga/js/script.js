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

const acceptButtons = document.querySelectorAll(".other-card-accept");
const declineButtons = document.querySelectorAll(".other-card-decline");


acceptButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".other-card");

        card.classList.toggle("selected");

    });

});


declineButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".other-card");


        card.classList.add("hide");


        setTimeout(() => {
            card.remove();
        }, 300);

    });

});