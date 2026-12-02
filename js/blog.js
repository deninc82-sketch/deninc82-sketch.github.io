const mainContent = document.querySelector('.main-content');

fetch('https://dummyjson.com')
    .then(response => {
        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        mainContent.innerHTML = '';

        data.posts.forEach(post => {
            const article = document.createElement('article');
            article.classList.add('post');

            const title = document.createElement('h2');
            title.textContent = post.title;

            const body = document.createElement('p');
            body.textContent = post.body;

            article.append(title, body);
            mainContent.appendChild(article);
        });
    })
    .catch(error => {
        console.error('Не вдалося завантажити дописи:', error);
        mainContent.innerHTML = '<p>Помилка завантаження статей. Спробуйте пізніше.</p>';
    });
