// let config="http://16129bc324.51mypc.cn/";
//let config = 'http://18.138.57.197';
let config = 'https://vcc.tech';
let config1 = 'http://82.157.141.91:8004';
// let config="http://16129bc324.51mypc.cn"

function showImg(url) {
  return config + '/file/preview?fileId=' + url + '&width=1000&height=1000';
}
//换行符替换
function replaceText(val) {
  if (val) {
    return val.replace(/(\r\n)|(\n)/g, '<br/>');
  } else {
    return '';
  }
}
function IsPC() {
  var userAgentInfo = navigator.userAgent;
  var Agents = [
    'Android',
    'iPhone',
    'SymbianOS',
    'Windows Phone',
    'iPad',
    'iPod',
  ];
  var flag = true;
  for (var v = 0; v < Agents.length; v++) {
    if (userAgentInfo.indexOf(Agents[v]) > 0) {
      flag = false;
      break;
    }
  }
  return flag;
}
(function () {
  var params =
    'width=350,user-scalable=no,initial-scale=' +
    screen.width / 375 +
    ',minimum-scale=' +
    screen.width / 375 +
    '';
  var viewport = document.createElement('meta');
  viewport.setAttribute('name', 'viewport');
  viewport.setAttribute('content', params);
  document.head.appendChild(viewport);
})();
function getTime(val) {
  if (val) {
    var data = new Date(val.replace(/-/g, '/'));
    var year = data.getFullYear();
    var month = data.getMonth() + 1;
    var day = data.getDate();
    var hour = data.getHours();
    var mint = data.getMinutes();
    var second = data.getSeconds();
    return (
      year +
      '-' +
      (month > 9 ? month : '0' + month) +
      '-' +
      (day > 9 ? day : '0' + day)
    );
  }
}
//获取education分类
function getEduClassfily() {
  $.ajax({
    type: 'get',
    url: config + '/classify/list',
    headers: {},
    data: {
      classifyType: 3,
    },
    success: function (data) {
      if (data.code == '0000') {
        fillSubBar('.edu_sub', 'education', data.data);
      } else {
        //alert("查询错误" + data.message)
      }
    },
    error: function (jqXHR) {
      //alert("发生错误：" + jqXHR.status);
    },
  });
}
//获取people分类
function getPeoClassfily() {
  $.ajax({
    type: 'get',
    url: config + '/classify/list',
    headers: {},
    data: {
      classifyType: 1,
    },
    success: function (data) {
      if (data.code == '0000') {
        fillSubBar('.peo_sub', 'people', data.data);
      } else {
        //alert("查询错误" + data.message)
      }
    },
    error: function (jqXHR) {
      //alert("发生错误：" + jqXHR.status);
    },
  });
}
//获取position分类
function getPosClassfily() {
  $.ajax({
    type: 'get',
    url: config + '/position/queryAllCode',
    headers: {},
    data: {},
    success: function (data) {
      if (data.code == '0000') {
        fillSubBar('.pos_sub', 'position', data.data);
      } else {
        //alert("查询错误" + data.message)
      }
    },
    error: function (jqXHR) {
      //alert("发生错误：" + jqXHR.status);
    },
  });
}
function fillSubBar(name, url, data) {
  var ele = '';
  var href = '';
  var fillData = data.sort(function (a, b) {
    return a.sort - b.sort;
  });
  fillData.map(function (item) {
    if (item.classifyName) {
      href = 'https://vcc.tech/' + url + '?type=' + item.classifyName;
      ele +=
        '<a class="sub_bar min_bar_item" href="' +
        href +
        '">' +
        item.classifyName +
        '</a>';
    } else {
      href = 'https://vcc.tech/' + url + '?type=' + item;
      ele +=
        '<a class="sub_bar min_bar_item" href="' + href + '">' + item + '</a>';
    }
  });
  $(name).append(ele);
}
$(document).on('click', '.min_bar_item', function () {
  var isBlcok = $(this).children('.sub_ct').css('display') === 'block';
  if (!isBlcok) {
    $(this).children('.sub_ct').css('display', 'block');
    $(this).children('.bar_more').addClass('rotate');
  } else {
    $(this).children('.sub_ct').css('display', 'none');
    $(this).children('.bar_more').removeClass('rotate');
  }
});
getPosClassfily();
getEduClassfily();
getPeoClassfily();
$(document).on('mouseover mouseout', '.btn_div .wx_icon', function (event) {
  if (event.type == 'mouseover') {
    $('.wx_qrd').css('display', 'block');
  } else if (event.type == 'mouseout') {
    $('.wx_qrd').css('display', 'none');
  }
});
$(document).scroll(function () {
  if (IsPC()) {
    var sHeigh = $(this).scrollTop();
    if (sHeigh > 110) {
      $('.header_row').addClass('fixNav');
      $('.header_logo').css('padding-bottom', '50px');
    } else {
      $('.header_row').removeClass('fixNav');
      $('.header_logo').css('padding-bottom', '0px');
    }
  } else {
    return;
  }
});
$(document).on('click', '.menu_min', function () {
  // $(".bg_modal").css("display","block");
  $('.min_bar').css('height', '100%');
  $(this).css('display', 'none');
  $('.close_min').css('display', 'block');
  // $(".close_min").css("height","25px")
  // $(".bars").addClass("hide");
});
$(document).on('click', '.close_min', function () {
  // $(".bg_modal").css("display","none");
  $('.min_bar').css('height', '0');
  $(this).css('display', 'none');
  $('.menu_min').css('display', 'block');
  // $(".bars").removeClass("hide");
});
