/* 紹介コード：?ref=コード で来た人を6か月覚えておき、お問い合わせフォームに入れる */
(function(){
 var K="fk_ref",OK=/^[A-Za-z0-9_-]{2,24}$/,DAYS=183,code="",q=null;
 try{q=new URLSearchParams(location.search).get("ref");}catch(e){}
 try{
  if(q&&OK.test(q)){localStorage.setItem(K,JSON.stringify({c:q,t:Date.now()}));}
  var s=JSON.parse(localStorage.getItem(K)||"null");
  if(s&&OK.test(s.c)&&Date.now()-s.t<DAYS*864e5){code=s.c;}else{localStorage.removeItem(K);}
 }catch(e){}
 if(!code&&q&&OK.test(q))code=q;
 if(q!==null){try{var u=new URL(location.href);u.searchParams.delete("ref");history.replaceState(null,"",u.pathname+u.search+u.hash);}catch(e){}}
 var box=document.getElementById("ask-ref"),inp=document.getElementById("f-ref");
 if(box&&inp&&code){inp.value=code;box.hidden=false;}
})();
