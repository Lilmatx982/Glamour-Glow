function scrollToProducts(){
    document.getElementById('products').scrollIntoView({behavior:'smooth'});
}

function buyProduct(product){
    alert(product + ' added to cart!');
}
