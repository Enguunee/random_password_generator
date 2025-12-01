const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let pass1El = document.getElementById("pass1-el")
let pass2El = document.getElementById("pass2-el")
let new_password_1 = ""
let new_password_2 = ""

function random_charachter(){
    let random_password = ""
    for(let i = 0; i<15; i++){
        let random_index = Math.floor(Math.random()*characters.length)
        random_password += characters[random_index]
    }
    return random_password
}

function generate_passwords(){
    new_password_1 = random_charachter()
    new_password_2 = random_charachter()
    pass1El.textContent = new_password_1
    pass2El.textContent = new_password_2
    
}


