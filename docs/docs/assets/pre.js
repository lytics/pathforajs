$(document).ready(function() {
   $('pre[data-src]').each(function() {
    var pre = $(this),
        url = $(this).attr('data-src');
      $.ajax({
        url : url,
        dataType: "text",
        success : function (data) {
          var lang;

          switch(url.split('.').pop()) {
            case 'js':
              lang = "javascript";
              break;
            case 'css':
            case 'sass':
              lang = "css";
              break;

            case 'html':
              lang = "html";
              break;
          }

          var code = $('<code>').addClass(lang + ' hljs').text(data);
          pre.empty().append(code);
          hljs.highlightBlock(code.get(0));
        }
      });
   });
}); 