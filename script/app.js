let products = [
    {
        id: 1,
        name: 'Crazy',
        price: 31000,
        img: 'images/products/burger-1.png',
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
    {
        id: 2,
        name: 'Light',
        price: 26000,
        img: 'images/products/burger-2.png',
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
    {
        id: 3,
        name: 'CheeseBurger',
        price: 29000,
        img: 'images/products/burger-3.png',
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
    {
        id: 4,
        name: 'dBurger',
        price: 24000,
        img: 'images/products/burger-4.png',
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
    {
        id: 5,
        name: 'Big Burger',
        price: 44000,
        img: 'https://www.gazeta.uz/media/img/2017/10/rr0FZu15072899709337_b.jpg',
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
]

const wrapperList = document.querySelector('.wrapper__list')

function renderBurgers() {
    
    products.forEach((item) => {
        let { id, name, img, price } = item
        wrapperList.innerHTML += `<div class="wrapper__list-card" id="${id}">
                <p class="wrapper__list-count"></p>
                <img class="wrapper__list-image" src="${img}" alt="">
                <h3 class="wrapper__list-title">${name}</h3>
                <div class="wrapper__list-sub">
                    <p class="wrapper__list-text">${price} сум</p>
                    <button class="wrapper__list-btn"><img src="images/sell-icon.svg" alt=""></button>
                </div>
            </div>`
    })
    
    
}
renderBurgers()


const btns = document.querySelectorAll('.wrapper__list-btn')
const basketBtn = document.querySelector('.wrapper__navbar-btn')
const basket    = document.querySelector('.wrapper__navbar-basket')
const basketClose = document.querySelector('.wrapper__navbar-close')
const basketTotalCount = document.querySelector('.wrapper__navbar-count')
const basketTotalPrice = document.querySelector('.wrapper__navbar-totalprice')
const basketList  = document.querySelector('.wrapper__navbar-checklist')
const lvl = document.querySelector('.LVL')


let korzina = []

basketBtn.addEventListener('click', () => basket.classList.add('active'))
basketClose.addEventListener('click', () => basket.classList.remove('active'))


btns.forEach((btn) => {
    btn.addEventListener('click', () => addAmount(btn))
})

function addAmount(btn) {
    // closest() - встроенный метод который позволяет подключаться к ближайшему указаному родителю
    // getAttribute() - получает значение указаного атрибута
    let card = btn.closest('.wrapper__list-card')
    let id = card.getAttribute('id')
   
    let burger = products.find((item) => item.id == id)
    if(burger.amount < 10) {
        burger.amount++
    }else {
        alert('Слишком много бургеров')
    }
    
    addToKorzina(burger)
    countAndSum()
    outBasketList()
}

function addToKorzina(burger) {
    if(burger.amount > 0) {
        if(!korzina.includes(burger)) {
            korzina.push(burger)
        }
    } 
}

function countAndSum() {
    basketTotalPrice.innerHTML = totalSum()
    let amount = totalCount()
    if(amount > 0) {
        basketTotalCount.classList.add('active')
        basketTotalCount.innerHTML = amount
    }else {
        basketTotalCount.classList.remove('active')
        basketTotalCount.innerHTML = ''
    }
}
 
function totalSum() {
    let sum = 0
    products.forEach((product) => {
        sum += product.totalSum
    })
    return sum + "сумм"
}

function totalCount() {
    let sum = 0
    products.forEach((product) => {
        sum += product.amount
    })
    return sum
}


function outBasketList () {
    
    basketList.innerHTML = ''
    korzina.forEach((product) => {
        basketList.innerHTML +=  `<div class="navbar__item">
            <div class="navbar__item-left">
                <img src="${product.img}" alt="">
                <div class="navbar__item-left-info">
                    <p class="navbar__item-left-name">${product.name}</p>
                    <p class="navbar__item-left-price">${product.price} сум</p>
                </div>
            </div>
            <div class="navbar__item-right">
                <button data-symbol="-"  class="navbar__item-btn">-</button>
                <span class="navbar__item-count">${product.amount}</span>
                <button data-symbol="+"  class="navbar__item-btn">+</button>
            </div>
        </div>`
    })
}


window.addEventListener('click', (event) => {
    if(event.target.classList.contains('navbar__item-btn')) {
        let name = event.target.closest('.navbar__item').querySelector('.navbar__item-left-name').innerHTML
        let burger = products.find((product) => product.name == name)
        if(event.target.getAttribute('data-symbol') == '+') {
            burger.amount++
        }else {
            burger.amount--
        }
        korzina = korzina.filter((product) => product.amount > 0)
        outBasketList()
        countAndSum()
    }
    
})

let i = 0

function rek() {
    if(i < 100) {
        
        i++
        lvl.textContent = i
        setTimeout(() => rek(), 150)
    }else if(i = 100){
        lvl.textContent = i + ' LVL'
    }
}

rek()
