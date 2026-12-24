const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{
  const w=new BrowserWindow({width:860,height:900,autoHideMenuBar:true});
  w.loadFile('index.html');
});
app.on('window-all-closed',()=>app.quit());
