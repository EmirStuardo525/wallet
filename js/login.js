
function login(){
    var UsuarioReal= 'Emir';
    var claveReal = 'Emir1234';
    let Usuario= $('#usuario').val() ;
    let Clave= $('#clave').val();
    console.log(Usuario);
    console.log(Clave);

    if(isNaN(Usuario) || isNaN(Clave)){
        alert('No ingrese datos vacios');
        return;
    }
    if (UsuarioReal == Usuario && claveReal == Clave) {
            console.log('Entro');
        }else{
            if (Usuario != UsuarioReal && claveReal == claveReal ) {
                alert('Nombre de Usuario Incorrecto');
            }else if (Clave != claveReal && UsuarioReal == Usuario ) {
                alert('Contraseña incorrecta');
            }
        }
}
/*
$('#boton').sutmit(function(){
    
    var UsuarioReal= 'Emir';
    var claveReal = 'Emir1234';
    let Usuario= $('#usuario').val() ;
    let Clave= $('#clave').val();
    console.log(Usuario);
    console.log(Clave);

    if(isNaN(Usuario) || isNaN(Clave)){
        alert('No ingrese datos vacios');
        return;
    }
    if (UsuarioReal == Usuario && claveReal == Clave) {
            console.log('Entro');
            window.location.replace("../menu.html");
        }else{
            if (Usuario != UsuarioReal && claveReal == claveReal ) {
                alert('Nombre de Usuario Incorrecto');
            }else if (Clave != claveReal && UsuarioReal == Usuario ) {
                alert('Contraseña incorrecta');
            }
        }
});



