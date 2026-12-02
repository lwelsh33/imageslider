// Variables 

let nextBtn = document.querySelector('.next')
let prevBtn = document.querySelector('.prev')

let slider = document.querySelector('.slider')
let sliderList = document.querySelector('.slider .list')
let thumbnail = document.querySelector('.slider .thumbnail')
let thumbnailitems = thumbnail.querySelectorAll('.item')

thumbnail.appendChild(thumbnailitems[0])

//Function for next button
nextBtn.onclick = function () {
    moveSlider('next')
}

//Function for prev button
prevBtn.onclick = function () {
    moveSlider('prev')
}

//Function for moveSlider

function moveSlider(direction) {
    let sliderItems = sliderList.querySelectorAll('.item')
    let thumbnailItems = document.querySelectorAll('.thumbnail .item')

    if (direction === 'next') {
        sliderList.appendChild(sliderItems[0])
        thumbnail.appendChild(thumbnailItems[0])
        slider.classList.add('next')
    }   else{msthumbnailItems.length
        sliderList.prepend([sliderItems. length-1])
        thumbnail.prepend(thumbnailItems[thumbnailItems.length-1])
        slider.classList.add('next')
    }
    slider.addEventListener('animationend', function(){
        if (direction === 'next') {
            slider.classList.remove('next')
        } else{
            slider.classList.remove('prev')
        }
    }, {once: true})// remove the even listener after it's triggered once 
}