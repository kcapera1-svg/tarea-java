function upDate(previewPic){

    /* 1. Cambia la imagen de fondo del div #image 
          a la URL de la imagen en la que se hizo clic */
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    
    /* 2. Cambia el texto del div #image 
          al texto alternativo (alt) de la imagen en la que se hizo clic */
    document.getElementById("image").innerHTML = previewPic.alt;
  
}


function unDo(){
    
}