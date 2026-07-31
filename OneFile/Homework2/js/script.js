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

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('journeyModal');
    const openButtons = document.querySelectorAll('.js-open-modal');
    const closeButton = document.querySelector('.modal-close');

    openButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('is-open');
        });
    });

    closeButton.addEventListener('click', () => {
        modal.classList.remove('is-open');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('is-open');
        }
    });
});