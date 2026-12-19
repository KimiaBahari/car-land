document.addEventListener('DOMContentLoaded', function () {
        const searchBtn = document.getElementById('searchbtn');
        
        searchBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const searchQuery = document.getElementById('searchf').value;
            alert('You searched for: ' + searchQuery);
        });
    });