let i = 0;


function add(a) {
    if (a == 1) {
        i = i + 1;
        console.log(i)
        let a = document.getElementById("num")
        a.innerText = `${i}`

        let arr = [];
        let b = document.getElementsByClassName("price")[0].innerText;
        let c = document.getElementsByClassName("food")[0].innerText;
        arr.push(b)
        arr.push(c)
        localStorage.setItem("data1", JSON.stringify(arr))
    }
    else if (a == 2) {
        i = i + 1;
        console.log(i)
        let a = document.getElementById("num")
        a.innerText = `${i}`

        let arr = [];
        let b = document.getElementsByClassName("price")[1].innerText;
        let c = document.getElementsByClassName("food")[1].innerText;
        arr.push(b)
        arr.push(c)
        localStorage.setItem("data2", JSON.stringify(arr))
    }
    else if (a == 3) {
        i = i + 1;
        console.log(i)
        let a = document.getElementById("num")
        a.innerText = `${i}`

        let arr = [];
        let b = document.getElementsByClassName("price")[2].innerText;
        let c = document.getElementsByClassName("food")[2].innerText;
        arr.push(b)
        arr.push(c)
        localStorage.setItem("data3", JSON.stringify(arr))
    }
    else if (a == 4) {
        i = i + 1;
        console.log(i)
        let a = document.getElementById("num")
        a.innerText = `${i}`

        let arr = [];
        let b = document.getElementsByClassName("price")[3].innerText;
        let c = document.getElementsByClassName("food")[3].innerText;
        arr.push(b)
        arr.push(c)
        localStorage.setItem("data4", JSON.stringify(arr))
    }
    else if (a == 5) {
        i = i + 1;
        console.log(i)
        let a = document.getElementById("num")
        a.innerText = `${i}`

        let arr = [];
        let b = document.getElementsByClassName("price")[4].innerText;
        let c = document.getElementsByClassName("food")[4].innerText;
        arr.push(b)
        arr.push(c)
        localStorage.setItem("data5", JSON.stringify(arr))
    }
    else if (a == 6) {
        i = i + 1;
        console.log(i)
        let a = document.getElementById("num")
        a.innerText = `${i}`

        let arr = [];
        let b = document.getElementsByClassName("price")[5].innerText;
        let c = document.getElementsByClassName("food")[5].innerText;
        arr.push(b)
        arr.push(c)
        localStorage.setItem("data6", JSON.stringify(arr))
    }


    else {
        console.log("value is not valid")
    }

}

let z = fetch("https://dummyjson.com/c/f37a-306c-4ab0-9a97")
let y = z.then((item) => item.json())
y.then(
    function(data) {
        console.log(data)
        console.log(data[0])
        let x = document.getElementsByClassName("variety")[0]
        x.innerText = data[0].item
        console.log(x)
        let m = document.getElementsByClassName("amount")[0]
        m.innerText=`${data[0].value}`
        console.log(m)
        let n = document.getElementsByClassName("variety")[1]
        n.innerText = data[1].item
        console.log(n)
        let o = document.getElementsByClassName("amount")[1]
        o.innerText=`${data[1].value}`
        console.log(o)
        let p = document.getElementsByClassName("variety")[2]
        p.innerText = data[2].item
        console.log(p)
        let q = document.getElementsByClassName("amount")[2]
        q.innerText=`${data[2].value}`
        console.log(q)

        

    }
)
    .catch(
        function() {
            console.log("sad")
        }
    )

    

        



