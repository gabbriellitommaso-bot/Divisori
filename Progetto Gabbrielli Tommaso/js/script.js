function Inserisci(){
    let input;
    let output;
    let conta = 0;
    let divisori = [];

    input = document.getElementById("form").value;
    input = parseInt(input);
    


    output = document.getElementById("spinner");

    
    if(input != 0 && isNaN(input)==false){
        for(let i=1; i <=input; i++){
            if(input % i == 0){
                conta++;
                divisori.push(i);
            }
        }

        if(conta ==1 || conta ==2){
            output.innerHTML = "NUM PRIMO";
        }else{
            output.innerHTML = conta + "+" +divisori;
        }
        

    }else{
        output.innerHTML = "NOO";
    }
    

    


}