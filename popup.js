document.getElementById("start").onclick = () => {
    chrome.tabs.query({active:true,currentWindow:true}, tabs=>{
        chrome.tabs.sendMessage(tabs[0].id,{action:"start"})
    })
}

document.getElementById("download").onclick = () => {
    chrome.tabs.query({active:true,currentWindow:true}, tabs=>{
        chrome.tabs.sendMessage(tabs[0].id,{action:"download"})
    })
}