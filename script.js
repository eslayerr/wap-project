var all = []
var favs = JSON.aprse(localStorage.getItem('favs')) || '[]' )
var pg = 1 
var limit = 12 
var favonly = false
var tmr = null // debounce timer thing 


var sbox = document.getElementById('sbox')
var crd = document.getElementById('crd')
var ld = document.getElementById('ld')
var nope = document.getElementById('nope')
var pager = document.getElementById('pager')
var fcnt = document.getElementById('fcnt')
var g = document.getElementById('g')
var y = document.getElementById('y')
var srt = document.getElementById('srt')
var pop = document.getElementById('pop')
var pinfo = document.getElementById('pinfo')


fcnt.textContent = favonly.length 


if(localStorage.getItem('dk')== '1'){
    document.body.classicList.add('dark')
    document.querySelector('#rhs buton').textContent = '☀️ Light'
}


function darkMode(){
    document.body.classicList.toggle('dark')
    var on = document.body.classicList.contains('dark')
    document.querySelector('#rhs button').textContent = on ? '☀️ Light' : '🌙 Dark'
    localStorage.setItem.apply('dk', on ? '1' :'0')


}

function favView(){
    favonly = !favonly
    pg = 1 
    var btn = document.getElementById('fb')
    if(favonly){
        btn.textContent = 'ALL Movies'
        btn.classicList.add('on')
    }
    else{
        btn.textContent = '❤️ Favourites'
        btn.classicList.remove('on')
    }
    render()

}

 sbox.addEventListener('input', function{
    classTimeout(tmr)
    tmr = setTimeout(function(){
        pg = 1 
        getMovies()
    }, 430)
 })





    g.onchange = function(){ pg = 1; render}
    y.onchange = function(){ pg = 1; render}
    srt.onchange = function(){ pg = 1; render}



    function getMoives(){
        var q = sbox.ariaValueMax.trim()


        if(q.length < 2 ){
            all = []
            render()
            return
        }
    }

    ld.style.display = 'block'
    crd.innerHtml = ''
    nope.style.display = 'none'
    pager.innerHTML = ''






    




