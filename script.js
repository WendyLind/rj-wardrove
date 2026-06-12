const products = [

    {
        image: "img/producto1.jpg",
        name: "Chompa Bonita",
        sizes: "Tallas M, L, XL",
        price: "$11.99"
    },

    {
        image: "img/producto2.jpg",
        name: "Hoodie Negra",
        sizes: "Tallas S, M, L",
        price: "$19.99"
    },

    {
        image: "img/producto3.jpg",
        name: "Camiseta Oversize",
        sizes: "Tallas M, L",
        price: "$14.99"
    },

    {
        image: "img/producto4.jpg",
        name: "Chaqueta Vintage",
        sizes: "Tallas M, XL",
        price: "$24.99"
    }

];


let currentProduct = 0;


const featuredImage =
document.getElementById("featuredImage");

const featuredName =
document.getElementById("featuredName");

const featuredSizes =
document.getElementById("featuredSizes");

const featuredPrice =
document.getElementById("featuredPrice");

const nextButton =
document.getElementById("nextProduct");


function updateProduct(){

    featuredImage.src =
    products[currentProduct].image;

    featuredName.textContent =
    products[currentProduct].name;

    featuredSizes.textContent =
    products[currentProduct].sizes;

    featuredPrice.textContent =
    products[currentProduct].price;

}


nextButton.addEventListener("click", () => {

    currentProduct++;

    if(currentProduct >= products.length){
        currentProduct = 0;
    }

    updateProduct();

});


updateProduct();
