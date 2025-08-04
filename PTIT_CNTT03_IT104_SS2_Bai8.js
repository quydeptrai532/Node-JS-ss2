let userInfo = {
    name: "John",
    age: 25,
    location: {
        city: "HaNoi",
        country: "VietNam"
    },
    contact: {
        email: "John@example.com",
        phone: "0123456789"
    },
    job: {
        title: "Developer",
        company: "Teach Corp"
    }
}

function displayUserInfo(user) {
    let {
        name: name,
        age: age,
        location: { city: cityName, country: countryName },
        contact: { email: emailName = "unknown", phone: phone = "unknown" } = {},
        job: { title: title = "unknown", company: companyName = "unknown" } = {}
    } = user

    console.log(`${name} is ${age} year old lives in ${cityName},${countryName} work as ${title} at ${companyName} 
    and can be contacted via ${emailName} or ${phone} `)

}
displayUserInfo({ name: "Anna", age: 30, location: { city: "Da Nang", country: "Vietnam" } })
displayUserInfo(userInfo)