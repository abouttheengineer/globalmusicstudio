// スマホのメニューは、項目を押したら閉じる
document.querySelectorAll('details a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').removeAttribute('open')})});
