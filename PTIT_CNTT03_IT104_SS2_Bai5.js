let phoneBook=[];

function addContact(name,phone,email){
    phoneBook.push({name,phone,email})
}

function displayContact(){
    if(phoneBook.length<=0){
        console.log("Khong co lien he nao trong danh ba");
        return
    }
    for(const{name,phone,email}of phoneBook){
        console.log(`Ten:${name}`)
        console.log(`So dien thoai:${phone}`)
        console.log(`Email:${email}`)
        console.log(`----------------`)
    }
}

addContact("Quydz","123456789","123@gmail.com");
addContact("Quydz2","023456789","1234@gmail.com");
displayContact();