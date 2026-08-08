chrome.runtime.onInstalled.addListener(()=>{

chrome.storage.sync.set({

focusMode:false,

blockedSites:[],

sessions:0,

focusMinutes:0

});


});