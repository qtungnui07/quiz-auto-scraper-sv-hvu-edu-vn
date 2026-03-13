let bank = []
let running = false

function grab(){

    let text = document.body.innerText

    let blocks = text.split(/Câu\s+\d+:/).slice(1)

    blocks.forEach(b=>{

        let lines = b.trim().split("\n").filter(x=>x.trim())

        let question = lines[0]

        let answers = lines.slice(1,5)

        if(question && answers.length===4){

            if(!bank.find(q=>q.question===question)){

                bank.push({
                    question:question,
                    answers:answers
                })

                console.log("Saved:",question)
            }

        }

    })

}

function randomAnswer(){

    let radios = document.querySelectorAll("input[type=radio]")

    if(radios.length){

        radios[Math.floor(Math.random()*radios.length)].click()
    }

}

function next(){

    let btn = [...document.querySelectorAll("button")]
        .find(b=>b.innerText.includes("Câu hỏi tiếp theo"))

    if(btn) btn.click()

}

function loop(){

    if(!running) return

    grab()
    randomAnswer()
    next()

    setTimeout(loop,1500)
}

chrome.runtime.onMessage.addListener((msg)=>{

    if(msg.action==="start"){

        running = true
        loop()

    }

    if(msg.action==="download"){

        let blob = new Blob([JSON.stringify(bank,null,2)],{type:"application/json"})
        let url = URL.createObjectURL(blob)

        let a = document.createElement("a")
        a.href = url
        a.download = "questions.json"
        a.click()

    }

})