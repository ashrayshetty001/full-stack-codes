let url="https://www.google.com";

fetch(url)
.then((res)=>{
    console.log(res);
    res.json().then((data)=>{
        console.log(data);
    })
})
.catch((error)=>{
    console.log(err);
})

//axios.get(''),(url,config),(url+search)

// REST --representational state transfer