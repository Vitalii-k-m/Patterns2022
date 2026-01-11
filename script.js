import { NewsElementCreator } from "./library/creators/NewsElementCreator.js";
import { UserElementCreator } from "./library/creators/UserElementCreator.js";
import { FormElementCreator } from "./library/creators/FormElementCreator.js";
import { Config } from "./library/singletons/Config.js";
import { ThemeFactory } from "./library/factories/ThemeFactory.js";
import { FormBuilder } from "./library/builders/FormBuilder.js";

const config = Config.getInstance();

const newsCreator = new NewsElementCreator();
const news = newsCreator.create({ 
    title: 'Main News', 
    image: 'img/news.png', 
    link: 'https://example.com/news1' 
});
news.build();
document.body.appendChild(news.getDOMElement());

const clonedNews = news.clone();
document.body.appendChild(clonedNews.getDOMElement());

const userCreator = new UserElementCreator();
const user = userCreator.create({
    firstName: "Олександр",
    lastName: "Коваленко",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
});
user.build();
document.body.appendChild(user.getDOMElement());

const user2 = userCreator.create({
    firstName: "Марія",
    lastName: "Шевченко",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
});
user2.build();
document.body.appendChild(user2.getDOMElement());

const formCreator = new FormElementCreator();
const loginForm = formCreator.create({});
loginForm.build();
const formElement = loginForm.getDOMElement();

formElement.addEventListener('submit', (e) => {
    e.preventDefault();
    const login = formElement.querySelector('input[name="login"]').value;
    const password = formElement.querySelector('input[name="password"]').value;
    alert(`Login: ${login}\nPassword: ${password}`);
});

document.body.appendChild(formElement);

let currentBtnElement;

function createThemeButton() {
    const factory = ThemeFactory.getFactory(config.theme);
    const btn = factory.createButton();
    const btnEl = btn.build();
    
    btnEl.addEventListener('click', () => {
        config.theme = config.theme === 'light' ? 'dark' : 'light';
        
        const newBtnElement = createThemeButton();
        
        currentBtnElement.replaceWith(newBtnElement);
        currentBtnElement = newBtnElement;
    });
    
    return btnEl;
}

currentBtnElement = createThemeButton();
document.body.appendChild(currentBtnElement);

const searchForm = new FormBuilder()
    .addField('text', 'Search news...')
    .addField('submit', 'Go')
    .build();

const searchButton = searchForm.querySelector('input[type="submit"]');
searchButton.addEventListener('click', (e) => {
    e.preventDefault();
    const searchValue = searchForm.querySelector('input[type="text"]').value;
    alert(`Searching for: ${searchValue}`);
});

const searchInput = searchForm.querySelector('input[type="text"]');
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        alert(`Searching for: ${searchInput.value}`);
    }
});

document.body.appendChild(searchForm);