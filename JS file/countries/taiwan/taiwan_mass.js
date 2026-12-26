// Taiwan Mass module: CRBC Traditional Chinese ordinary and dated official Mass PDFs.
(function registerTaiwanMass(global) {
  'use strict';

  global.countryMassData = global.countryMassData || {};
  const OFFICIAL = Object.freeze({
    commission: 'https://sliturgy.catholic.org.tw/',
    ordinary: 'https://drive.google.com/file/d/1l4QUsIEzjkeatOqWCRGlP1r-B7vsKqRy/view',
    eucharisticPrayers: 'https://drive.google.com/file/d/1Eja4YPO0-kl0Y5GpRRVfbJrxIYellpEg/view',
    dailyIndex: 'https://sliturgy.catholic.org.tw/daily-mass/',
    yearA: 'https://docs.google.com/spreadsheets/d/1MaMERUcrYPgHvEQ4wbeSs2n5UOqrnxd8WZ1vYAichZ8/edit',
    yearC: 'https://docs.google.com/spreadsheets/d/19kA740xpsHrmW23NbDyVeZ4iOXKOsJQ9Wu9qBUPuwWU/edit',
    localPropers: 'https://sliturgy.catholic.org.tw/new-saints/',
    localFeasts: 'https://sliturgy.catholic.org.tw/new-feast/',
    needsAndOccasions: 'https://sliturgy.catholic.org.tw/needs/'
  });

  // Filled from the hyperlinks in the official CRBC annual sheets.  Each entry
  // remains an external official PDF and is parsed only for the selected date.
  const dailyManifest = Object.freeze(Object.assign({}, {
    "20241201": [{
      "title": "將臨期第一主日",
      "id": "1ymp868NNZ-GSZCN0kNHVntE9Q1swCd0e"
    }],
    "20241202": [{
      "title": "將臨期第一周星期一",
      "id": "1I2BP_qRo9rJtJJORlPIjPdnE-Us0JWI5"
    }],
    "20241203": [{
      "title": (
        "聖方濟."
        + "薩威司鐸 ( 傳教區主保 )"
      ),
      "id": "1LL5kb7J2uVt7NVEmMpgD4F_pDqywZFTR"
    }],
    "20241204": [{
      "title": "將臨期第一周星期三",
      "id": "1-T6r60NQ6R8Xf1UlCcjQ2wWqcHMTZVpj"
    }],
    "20241205": [{
      "title": "將臨期第一周星期四",
      "id": "1-T6r60NQ6R8Xf1UlCcjQ2wWqcHMTZVpj"
    }],
    "20241206": [{
      "title": "將臨期第一周星期五",
      "id": "1mgQ0_iP5UlmOfV30t-w5rgoVt2Qq4p0r"
    }],
    "20241207": [{
      "title": "聖安博主教聖師(紀念日)",
      "id": "1FE-rOVKO7Q_nFGkqeSgE-I00eoK_5wzx"
    }],
    "20241208": [{
      "title": "將臨期第二主日",
      "id": "1ggOmXkJ7wTuBlRkMN4ogOSOLHqJSV1rD"
    }],
    "20241209": [{
      "title": "聖母始胎無原罪節",
      "id": "1Kvs87vXUreTWYXHKYOtrtzBr2gYZdp05"
    }],
    "20241210": [{
      "title": "將臨期第二周星期二",
      "id": "1tudt7SazlfDylTNgihh52onFDczBvhVC"
    }, {
      "title": "洛雷托聖母",
      "id": "1yTy2Q3b1t04qxt6iE87u51g6n2CivQJO"
    }],
    "20241211": [{
      "title": "將臨期第二周星期三",
      "id": "1XJspJhh4yB8VWNbPftXU4PBbcK-PvhM8"
    }],
    "20241212": [{
      "title": "將臨期第二周星期四",
      "id": "1Axxjrf4WNBqlPBI8Ho4g2MYhvHrVezw4"
    }],
    "20241213": [{
      "title": "聖璐琪(路濟亞) 貞女殉道",
      "id": "14B2nHRo9OajiKrLlVUImlVGMfvf59UI4"
    }],
    "20241214": [{
      "title": "聖十字若望司鐸聖師",
      "id": "1wqT6XOqRRa0cFdCotyBGemIX3o5IAAYi"
    }],
    "20241215": [{
      "title": "將臨期第三主日 (喜樂主日)",
      "id": "1oe4u4q-TplSyzaSuJAYmXMn3isvStKX1"
    }],
    "20241216": [{
      "title": "將臨期第三周星期一",
      "id": "17i3t95Vn5enSO3aeV1J3xy9egV59wvc3"
    }],
    "20241217": [{
      "title": "將臨期第三周星期二",
      "id": "17dUHgAV6XhkBKzfSq6RSGgwfXPus16uv"
    }],
    "20241218": [{
      "title": "將臨期第三周星期三",
      "id": "17vCYk8GL4zReYCRjTlwJbIf1QnXYB3bW"
    }],
    "20241219": [{
      "title": "將臨期第三周星期四",
      "id": "1MyOy_PlRP0EgISc9dB6c5RaynHYxaCiu"
    }],
    "20241220": [{
      "title": "將臨期第三周星期五",
      "id": "1qDALr6rxUQx5RfyPvgXgBp1623wuupnQ"
    }],
    "20241221": [{
      "title": "將臨期第三周星期六",
      "id": "1KSEwvrnI_Q5iViT0DlUjrYA4OvLCSuWV"
    }],
    "20241222": [{
      "title": "將臨期第四主日",
      "id": "1_ypkJwdJryelcXXCT5GA_xroeRlFr-gH"
    }],
    "20241223": [{
      "title": "將臨期第四周星期一",
      "id": "1afb8aIvc1x_WuomHTVVi2Ege_BKYy_2C"
    }],
    "20241224": [{
      "title": "將臨期第四周星期二",
      "id": "1iy10HxU6PPeQNg2T77z5sbCJlJLMzIXf"
    }],
    "20241225": [{
      "title": "聖誕節-子時彌撒",
      "id": "1F0rZu74Glu5CMdf90F26XKHo7UJEOhMF"
    }, {
      "title": "聖誕節-黎明彌撒",
      "id": "1PylLFFGQfKFpQ3c6XZypawZSpLZoyDmZ"
    }, {
      "title": "聖誕節-天明彌撒",
      "id": "19-HPInheAmph1NUBN1hsyZ_7DTgcbH3K"
    }],
    "20241226": [{
      "title": "聖德範(斯德望)",
      "id": "1Xivvl4elw4p9vnux7RVFMQzb4GXmstWy"
    }],
    "20241227": [{
      "title": "聖若望宗徒聖史",
      "id": "1NDWvh8vo_2o5_5faZL1R5LTZ6zVQaAOz"
    }],
    "20241228": [{
      "title": "諸聖嬰孩殉道",
      "id": "1vGO0_rs2QJL62TV7CHUgz1X1V0DeRqQY"
    }],
    "20241229": [{
      "title": "聖家節",
      "id": "1Ut5qTyoSibGXVNKJj1JBvUKoNKM3NIt4"
    }],
    "20241230": [{
      "title": "聖誕八日慶期第六日",
      "id": "1WqyvaRoNKRpfkarx8r6_HERRUh85xcNb"
    }],
    "20241231": [{
      "title": "聖誕八日慶期第七日",
      "id": "1asA5HdU4Z0Hq26JbF-6HKNOL3KyJofuK"
    }],
    "20250101": [{
      "title": "天主之母聖瑪利亞(世界和平日)",
      "id": "1sYdeNfFz6HBd7tWSlUPHV9sMduAW7XtK"
    }],
    "20250102": [{
      "title": (
        "聖西略及聖國瑞."
        + "納祥 主教聖師"
      ),
      "id": "1mFS3hBNM5sN36vdbcJ8ZmVcXM-fzUDn-"
    }],
    "20250103": [{
      "title": "聖誕期平日星期五",
      "id": "18mhPrOtlvYci6-ZKmh8bkF1gqbKZ6X_n"
    }],
    "20250104": [{
      "title": "聖誕期平日星期六",
      "id": "1Kq-vdKcTCTPfsdMF0ZJ8fH6stBZEpedO"
    }, {
      "title": "主顯節 前夕彌撒",
      "id": "1GbMu-0y5YOxtNzc-thZlI4UcdaVudlHB"
    }],
    "20250105": [{
      "title": "主顯節",
      "id": "1DXKHftWweiMgmwqvksDMGiV77WCYQ-gF"
    }],
    "20250106": [{
      "title": "主顯節後星期一",
      "id": "1GeUJ9O9wrjIqGFWtcmiKIT8O3AFbJqwn"
    }],
    "20250107": [{
      "title": "主顯節後星期二",
      "id": "10iRv8PZJcZOA0A5DY5UZ-uVzZSHYl8I4"
    }],
    "20250108": [{
      "title": "主顯節後星期三",
      "id": "1NGxqnwTGltd_muRONtsXPB3whdGJAYnD"
    }],
    "20250109": [{
      "title": "主顯節後星期四",
      "id": "1Tvf2txunx4fbwBk5Je2zopXk6yiWrgrg"
    }],
    "20250110": [{
      "title": "主顯節後星期五",
      "id": "1Ng3HREKPyCBwOF0clczWCVDAviZpZ7Yy"
    }],
    "20250111": [{
      "title": "主顯節後星期六",
      "id": "1C4CACjOmrhFPs8GqZT8_oducuishC1vH"
    }],
    "20250112": [{
      "title": "主受洗節",
      "id": "1VbHa5sOFWNRrIFcV1ns2tF2Dji5J1W5x"
    }],
    "20250113": [{
      "title": "常年期第一周星期一",
      "id": "1v7E3VJYmQzmJOuqOV8i1TqhWR0dCgB9M"
    }],
    "20250114": [{
      "title": "常年期第一周星期二",
      "id": "1YLgURBp350gJFrz6UePl3aD1bP-o3hc5"
    }],
    "20250115": [{
      "title": "常年期第一周星期三",
      "id": "1Tb-i7m21n3t2pd7WcSZJQGH__gxiYFxu"
    }],
    "20250116": [{
      "title": "常年期第一周星期四",
      "id": "1BjyaPbRnHB54OqZ3Mt61kB4XAxq1i8IP"
    }],
    "20250117": [{
      "title": "聖安當院長",
      "id": "1CROyD6FtlQlBDxI7s2-UT6JvKsQrX8ge"
    }],
    "20250118": [{
      "title": "常年期第一周星期六",
      "id": "1ZBL8OMm760kbg-eqvTgaeHkAoEZTK2Cd"
    }],
    "20250120": [{
      "title": "常年期第二周星期一",
      "id": "1-HoabPNmVdpBWCr5TRBwTwKQ8NLbMW5_"
    }],
    "20250121": [{
      "title": "聖雅妮 ( 依搦斯 ) 貞女殉道",
      "id": "1tjbVF2VIASd2ULhbM5R-YMWi3T_Eoy5Z"
    }],
    "20250122": [{
      "title": "常年期第二周星期三",
      "id": "10K5O8uZxuS64iHiE_UElAWxmZftnFcAG"
    }],
    "20250123": [{
      "title": "常年期第二周星期四",
      "id": "1I_nsqr1IkHCZB7H3iT4juN_RS85pg0zh"
    }],
    "20250124": [{
      "title": (
        "聖方濟."
        + "沙雷主教聖師"
      ),
      "id": "18IUmkA9zcme2jLP4QOqAUHlWJPxrgz3i"
    }],
    "20250125": [{
      "title": "聖保祿宗徒歸化",
      "id": "1J1ZzIQG6y3JVtB7DaeCXsnPWFpibwyzM"
    }],
    "20250126": [{
      "title": "常年期第三主日",
      "id": "1691sPMiOfy2ZQONm2diyn6bFrph0xrIn"
    }],
    "20250127": [{
      "title": "常年期第三周星期一",
      "id": "1lvfJyFlFv7HNPVChGJRhV5Vr13TNFiDe"
    }],
    "20250128": [{
      "title": "聖道茂(多瑪斯‧亞奎納)司鐸聖師",
      "id": "1jXHkEYL-WVgYhuGEOFzXB5JEoPSNOjUv"
    }],
    "20250129": [{
      "title": "常年期第三周星期三",
      "id": "1iPQKjw1fKbEmas6hx_GXhpIBSQLR_xO_"
    }, {
      "title": "春節(農曆新年)",
      "id": "1eBbvyTy2QFTTt7bnHvdw0Z175KaG1ffE"
    }],
    "20250130": [{
      "title": "真福雷永明司鐸",
      "id": "1ws44SXfmgh5sSTqGedtptPhI29fcd9VK"
    }],
    "20250131": [{
      "title": (
        "聖若望."
        + "鮑思高司鐸"
      ),
      "id": "1rHwBbuNF_ydxiZDjNUtpEfCYRyJqyls0"
    }],
    "20250201": [{
      "title": "常年期第三周星期六",
      "id": "1tkCy8AzO_IDE7caqm24es-J4ZoA1B4gX"
    }],
    "20250202": [{
      "title": "常年期第四主日獻耶穌於聖殿",
      "id": "1CeNb4_FV9GKXEPt39chkqOP8qGuJ1TWa"
    }],
    "20250203": [{
      "title": "常年期第四周星期一",
      "id": "1VNWaoq5sE_CuEYY01KCifgmeCi1PMvnm"
    }],
    "20250204": [{
      "title": "常年期第四周星期二",
      "id": "1EQjzS-gaUygXQ3okVaayj_VAIXRiIdn2"
    }],
    "20250205": [{
      "title": "聖佳德貞女殉道",
      "id": "1gquIJl7NUtGW0mUYmrOHMAG-Dk5hjMrk"
    }],
    "20250206": [{
      "title": (
        "聖鄭安道及聖保祿."
        + "三木等殉道"
      ),
      "id": "1j9rvBjO3hl8qRDleXPzCqbHOvj_rJwlL"
    }],
    "20250207": [{
      "title": "常年期第四周星期五",
      "id": "1oVRXVzLcTmQrX23buteouO0TeI9MiAB0"
    }],
    "20250208": [{
      "title": "常年期第四周星期六",
      "id": "13w-aDUCByhkuz_Gnax3lH4kL19ci7125"
    }],
    "20250209": [{
      "title": "常年期第五主日",
      "id": "1ymET05zX-6WlVUFLg77ywZacWElxEGid"
    }],
    "20250210": [{
      "title": "聖思嘉貞女",
      "id": "1n0LUestI39SOkx7FpqivwA4523KM8kxk"
    }],
    "20250211": [{
      "title": "常年期第五周星期二",
      "id": "19X3Mzd2pugOaDMS0sWkQAXW43n9TdXeJ"
    }, {
      "title": "露德聖母",
      "id": "14oq9siX3BNkBCq5PLM2dLUZ0usM6LFsj"
    }],
    "20250212": [{
      "title": "常年期第五周星期三",
      "id": "1m0olMAbAB8z1pUt5dMTXXTlF736Al0-X"
    }],
    "20250213": [{
      "title": "常年期第五周星期四",
      "id": "1AlBf3hQAG1d4ZMAdsUcRCV2pm3ZdSKuB"
    }],
    "20250214": [{
      "title": "聖啟祿隱修士及聖默道主教",
      "id": "1Bl4Ki2e0bub2DZoCp71KLJzJeDYrmTlg"
    }],
    "20250215": [{
      "title": "常年期第五周星期六",
      "id": "1BYIK02UZE0XaGZhqum8Dd81BQ0B_AjxH"
    }],
    "20250216": [{
      "title": "常年期第六主日",
      "id": "1kaTvQZyyfpcuy95YtAWmxOFK0CsdylWy"
    }],
    "20250217": [{
      "title": "常年期第六周星期一",
      "id": "1V06CLg9qE9NlMfc-v_J6sfOHmgCRBF_D"
    }],
    "20250218": [{
      "title": "常年期第六周星期二",
      "id": "10Fzw2J-hSIauu3VZZ6Xlw4HMtjsz5aTq"
    }],
    "20250219": [{
      "title": "常年期第六周星期三",
      "id": "1icvWjW6K4ukP8xPHt4gi8wf_lc98wyK1"
    }],
    "20250220": [{
      "title": "常年期第六周星期四",
      "id": "1eHMlQN1KUnU8_skQk8-68x700_nFnC0-"
    }],
    "20250221": [{
      "title": "常年期第六周星期五",
      "id": "1tS468DCQXHYeRDmkMzwzl0IzOmkLYpWU"
    }],
    "20250222": [{
      "title": "聖伯鐸建立宗座",
      "id": "1cmy-tzRzYOVV8ecdQoizPkAnNmfkJDn7"
    }],
    "20250223": [{
      "title": "常年期第七主日",
      "id": "1P3hFfsVkSYZTtGM91whN7911oUucyfv8"
    }],
    "20250224": [{
      "title": "常年期第七周星期一",
      "id": "1YiDLhY5aWVkH3O1AgrYfGn3D6z5n_I7w"
    }],
    "20250225": [{
      "title": "常年期第七周星期二",
      "id": "1dY-tc2BFZxeBBlI77677xtaKWLA93lr7"
    }],
    "20250226": [{
      "title": "常年期第七周星期三",
      "id": "16KN9p9bjQXj4xEDzvriJx6ezSKYIbkGT"
    }],
    "20250227": [{
      "title": "常年期第七周星期四",
      "id": "1D2KoAzSu7m9c-0CG8G8WW6mcb7pkMEit"
    }],
    "20250228": [{
      "title": "常年期第七周星期五",
      "id": "1s-ydTu17ylFXG9F4M7sa3RH84mGmgBRa"
    }]
  }, {
    "20250301": [{
      "title": "常年期第七周星期六",
      "id": "1jzY3l_BTpbZu7Kf7jh_TfdsYvZjlLMEr"
    }],
    "20250302": [{
      "title": "常年期第八主日",
      "id": "1Gb5RoMm3ioBezPU5cX01nhSlxpReFgYv"
    }],
    "20250303": [{
      "title": "常年期第八周星期一",
      "id": "1ViCoYxt-2RDy8ZrlBTbdHa3huHcvd96P"
    }],
    "20250304": [{
      "title": "常年期第八周星期二",
      "id": "14QzS9pF5KtErpS-CqWMfleOshWS4tRiT"
    }],
    "20250305": [{
      "title": "聖灰禮儀日 (守大、小齋 )",
      "id": "1uYanvno9K3FIS1bSIndc6g0AO5UHd9Ks"
    }],
    "20250306": [{
      "title": "聖灰禮儀後星期四",
      "id": "1eOXwLp-mCiFFfHrYp6ma2547JRfFcU7J"
    }],
    "20250307": [{
      "title": "聖灰禮儀後星期五",
      "id": "1jySSRw0ZkeyEct7858Tuu4ASqqqKJLRj"
    }],
    "20250308": [{
      "title": "聖灰禮儀後星期六",
      "id": "19n-_oiXMRZWsOjXpHp90EMiZ50KOyc5B"
    }],
    "20250309": [{
      "title": "四旬期第一主日",
      "id": "1ozOjEImBrafyGCpdHuuTicUGM4XHVgao"
    }],
    "20250310": [{
      "title": "四旬期第一周星期一",
      "id": "1gzbridRiV5lxKM9uUh8Y14bnQKiagpYA"
    }],
    "20250311": [{
      "title": "四旬期第一周星期二",
      "id": "1Qz3P6Gx5IiNun9nMxNWXtO1ssJsq6mnY"
    }],
    "20250312": [{
      "title": "四旬期第一周星期三",
      "id": "1F7LkwatIZNjFsZrSitPodLyxULEJgiaV"
    }],
    "20250313": [{
      "title": "四旬期第一周星期四",
      "id": "1MJO2mfoEJ0rswDoo1dsnpyfdAZPRwy_s"
    }],
    "20250314": [{
      "title": "四旬期第一周星期五",
      "id": "1ZtMf_vIehAqcNvNiz_4rTgZFygcAQCbO"
    }],
    "20250315": [{
      "title": "四旬期第一周星期六",
      "id": "15EWrtsHSLCiQkIMvCuC_um3GWy9Txvjv"
    }],
    "20250316": [{
      "title": "四旬期第二主日",
      "id": "1b8z-tlxed5JwooUnINAqAQ6sbpNC4Hq3"
    }],
    "20250317": [{
      "title": "四旬期第二周星期一",
      "id": "1PaTN4zZF681bwCV1rA3nHgeMfDRjXM1R"
    }],
    "20250318": [{
      "title": "四旬期第二周星期二",
      "id": "14cl9vvWNRZw97apnmbP4I-iNrR2vtst1"
    }],
    "20250319": [{
      "title": "聖若瑟(聖母淨配)(中華主保)",
      "id": "1seaIm4v2rYPpq38pijlvXPefQx9kp4Gb"
    }],
    "20250320": [{
      "title": "四旬期第二周星期四",
      "id": "1Wil0IYzB8u5rjixQ36WDBgZ0dJKPHi3K"
    }],
    "20250321": [{
      "title": "四旬期第二周星期五",
      "id": "1Ql8EUXJEEzOYqA24DAlSB_XHHuv7q7YI"
    }],
    "20250322": [{
      "title": "四旬期第二周星期六",
      "id": "1fsIV4Twh7UQUzHLsAuwK_P2MP2gAlIn6"
    }],
    "20250323": [{
      "title": "四旬期第三主日",
      "id": "1-XI0JoU_YHbnZqzn0RH9eGTJcPnEGO2J"
    }],
    "20250324": [{
      "title": "四旬期第三周星期一",
      "id": "1izVDWo2KfKM_LQhgfjHFG6_nyAMmGkSi"
    }],
    "20250325": [{
      "title": "預報救主降生(天使報喜)",
      "id": "1FKCDXyxqZTkO8TGd8ahRql18bArEaSWY"
    }],
    "20250326": [{
      "title": "四旬期第三周星期三",
      "id": "1kN7ol-oKRjFQ_Cnr6w1ZaAOTGV5_PtuB"
    }],
    "20250327": [{
      "title": "四旬期第三周星期四",
      "id": "1m8o5YfigLLXk8rXcXuzwmcN9BwUBqw_y"
    }],
    "20250328": [{
      "title": "四旬期第三周星期五",
      "id": "1ZGHriTtrg-rPHLRtNKIlVFxeB5BzpyDB"
    }],
    "20250329": [{
      "title": "四旬期第三周星期六",
      "id": "159e4iON_AfyqpxiqqEWjEPzNu9cye0kz"
    }],
    "20250330": [{
      "title": "四旬期第四主日(喜樂主日)",
      "id": "1Hnl05P5widiZDIZGiK62_PVBi99ZA-tn"
    }],
    "20250331": [{
      "title": "四旬期第四周星期一",
      "id": "1gbyFZdznlj308hgwwQJ0NulE0x1Zts8K"
    }],
    "20250401": [{
      "title": "四旬期第四周星期二",
      "id": "1LicBWrttn36KFggX_WKEd5Fr3TBCXrTC"
    }],
    "20250402": [{
      "title": "四旬期第四周星期三",
      "id": "1eOKWaQhQhyvgXNoEyuc_1gQvGyHM7JHk"
    }],
    "20250403": [{
      "title": "四旬期第四周星期四",
      "id": "1Ft9C8BRIrfpifsXi6pHsD1I7rdT6fTuv"
    }],
    "20250404": [{
      "title": "四旬期第四周星期五",
      "id": "1_vc7-S_69dEfld4TciY1WX3B2LK3T4h3"
    }],
    "20250405": [{
      "title": "四旬期第四周星期六",
      "id": "1wmUx4GtiEObDx4a0RGiEWmaZgw_6owF4"
    }],
    "20250406": [{
      "title": "四旬期第五主日",
      "id": "1t4EztAsbfe8OFPjDdbxeHl7P1Y7PYDfm"
    }],
    "20250407": [{
      "title": "四旬期第五周星期一",
      "id": "1-o_GWecvgxiH9LKvXiJXLu2LrmgYceTM"
    }],
    "20250408": [{
      "title": "四旬期第五周星期二",
      "id": "1oY-47IhF6ndS3teYLOkDAJhxo0VrA-gl"
    }],
    "20250409": [{
      "title": "四旬期第五周星期三",
      "id": "1BlzHY_8hG7tiFle2wBU4fcjYKKZTwj4A"
    }],
    "20250410": [{
      "title": "四旬期第五周星期四",
      "id": "1nJzBsJeKGodycT0u-EUI9oK647WUwvvY"
    }],
    "20250411": [{
      "title": "四旬期第五周星期五",
      "id": "19MYh5-OiM-V2ki-dav63TNqUR5mT9sRl"
    }],
    "20250412": [{
      "title": "四旬期第五周星期六",
      "id": "10XNfw_zt2s6FgNZGd4IisCFzrO9NsB2n"
    }],
    "20250413": [{
      "title": "基督苦難主日(聖枝主日)",
      "id": "1o_3WPhAyQoYYLHpDJ4BegKbpSW2mlZOF"
    }],
    "20250414": [{
      "title": "聖周星期一",
      "id": "1X0MUr6CDOzFUst5S875QXQDX_QBlk_ah"
    }],
    "20250415": [{
      "title": "聖周星期二",
      "id": "1s-3EGuW0lTg_8BTl2kz0qiJjs97TW3pv"
    }],
    "20250416": [{
      "title": "聖周星期三",
      "id": "1hS4PJhNch1dpSTni_58DbH3Kq8Y6fRtM"
    }],
    "20250417": [{
      "title": "早上-聖油彌撒",
      "id": "1AVvXnpJK8T2epG2aX6kcerdceHlIPRy-"
    }, {
      "title": "晚間-主的晚餐彌撒",
      "id": "1VpsJZrImXuru0NVxGVyhmRhnCJmzQe4Y"
    }],
    "20250418": [{
      "title": "聖周星期五-救主受難紀念",
      "id": "1cB1KuE_eY8zDzOl-BHmLOA2w_THusoPl"
    }],
    "20250419": [{
      "title": "耶穌復活節守夜禮",
      "id": "1pWcMzO3Mm-eXRB0s6jWz6KeQMyBBJvZv"
    }],
    "20250421": [{
      "title": "復活節八日慶期星期一",
      "id": "1c9H51WdRmt0pqJa8AuqSiklNgwk11tWw"
    }],
    "20250422": [{
      "title": "復活節八日慶期星期二",
      "id": "11DWcdQZRA-FHl9-LVF1bTBmNtAdpbfhj"
    }],
    "20250423": [{
      "title": "復活節八日慶期星期三",
      "id": "1NsXXhtkochtLFR2DrtEf84y8v58nIJVA"
    }],
    "20250424": [{
      "title": "復活節八日慶期星期四",
      "id": "18T4L8VLLiDsVkJJmSoLuyfOSNoIwu0rF"
    }],
    "20250425": [{
      "title": "復活節八日慶期星期五",
      "id": "1VB_EzZA34Ixv0CZdUoEMN8Q_Pebj0mea"
    }],
    "20250426": [{
      "title": "復活節八日慶期星期六",
      "id": "1zFbQRlc08i8s2MfdjVvDdSoCNe4eKPoW"
    }],
    "20250427": [{
      "title": "復活期第二主日(天主慈悲主日)",
      "id": "1-jx2FIkVEQSckKumCdvXo13gQJzbi-ku"
    }],
    "20250428": [{
      "title": "復活期第二周星期一",
      "id": "11B6NFQ-AAuIiop03XAUysD1h6_6p7GEH"
    }],
    "20250429": [{
      "title": "聖佳琳(加大利納)貞女聖師",
      "id": "1N9rBHgO_Z30MUIqzWu_G0vUXH_mxHsoM"
    }],
    "20250430": [{
      "title": "復活期第二周星期三",
      "id": "1jdoGYJBMOrmyupTnln-tucFBo1Bq2r-S"
    }],
    "20250501": [{
      "title": "復活期第二周星期四",
      "id": "15TIn6y1U1IGezWMaL-AyO1PqOVA3KezH"
    }],
    "20250502": [{
      "title": "聖達修(亞大納削)主教聖師",
      "id": "1jykmIIBYGm81_xHeVBVbo6D2lFKJnrKm"
    }],
    "20250503": [{
      "title": "聖斐理及聖雅格宗徒",
      "id": "18tokgaZhZa8E30_Ru3_CmvP3b5sPZBw6"
    }],
    "20250504": [{
      "title": "復活期第三主日",
      "id": "1mlbaGYjem0sKvG6XHkLqIAEVdr_kIk96"
    }],
    "20250505": [{
      "title": "復活期第三周星期一",
      "id": "1BPZ0EvpN2_vsmHXeb2kzPGN-5RvUwX1S"
    }],
    "20250506": [{
      "title": "復活期第三周星期二",
      "id": "1RXCwbcqM_TSHw91K-bJm0JuRy-w2-qNr"
    }],
    "20250507": [{
      "title": "復活期第三周星期三",
      "id": "1RsMmHrc6WwbQxzOo5--yZcVod46IIev1"
    }],
    "20250508": [{
      "title": "復活期第三周星期四",
      "id": "10dyffejrPXBiEFUX_8b-_WIj38GDFi5h"
    }],
    "20250509": [{
      "title": "復活期第三周星期五",
      "id": "1moXVvkzv73fDY5ukkjr-rOERUQO2a0LN"
    }],
    "20250510": [{
      "title": "中華聖母",
      "id": "1ryI6g0irWAXxHzTt7KNnnQa2eoHn_P_m"
    }],
    "20250511": [{
      "title": "復活期第四主日(聖召節)",
      "id": "1nws9-zJzKtEnUhGG2-DxFnHhDQELiDfH"
    }],
    "20250512": [{
      "title": "復活期第四周星期一",
      "id": "1cQQiLjIF5aonVOpAN8j6iccjX2foCwF7"
    }],
    "20250513": [{
      "title": "復活期第四周星期二",
      "id": "1iZl-TZoTuUsmWVRoXVu1lVKY4eoCtvGD"
    }],
    "20250514": [{
      "title": "聖瑪迪(瑪弟亞)宗徒",
      "id": "1QIeKbK92jmCl_DBIl_WKt9A_YUCacCGK"
    }],
    "20250515": [{
      "title": "復活期第四周星期四",
      "id": "1jws-bFYc7b977zByLNkDQuhxAW7SyuEi"
    }],
    "20250516": [{
      "title": "復活期第四周星期五",
      "id": "1FDjuoKPe2yicgl536hMG4hlA5MU3YOTl"
    }],
    "20250517": [{
      "title": "復活期第四周星期六",
      "id": "17a35TEJBQ4Y7ihi3YeURuJ91wfBnjz8M"
    }],
    "20250518": [{
      "title": "復活期第五主日",
      "id": "1SjZilrwoyxQgFBmviAtJ5jNOeRh4sHcg"
    }],
    "20250519": [{
      "title": "復活期第五周星期一",
      "id": "1K8gh7JNqlY3Q48mTIANtsTq6DHQ99iZ5"
    }],
    "20250520": [{
      "title": "復活期第五周星期二",
      "id": "1ZBMZVS8PSWWz0WJhcgiQCNV6oCERFqQQ"
    }],
    "20250521": [{
      "title": "復活期第五周星期三",
      "id": "1B5k1mkvNh5YJcpGnvYXiLHO4rqKm1NcZ"
    }],
    "20250522": [{
      "title": "復活期第五周星期四",
      "id": "1FoAJLfgjKVUXYlI51WLf6jMzCl5aqwS9"
    }],
    "20250523": [{
      "title": "復活期第五周星期五",
      "id": "1Uv5Vj4JTvn1kU8lHUo1ILtDzgcaqV1Lk"
    }],
    "20250524": [{
      "title": "進教之佑聖母",
      "id": "1jEH-pGxK6-fCyUAeJVZkWzAvUT2CgxXf"
    }],
    "20250525": [{
      "title": "復活期第六主日",
      "id": "14lABGwnReWCyauYft354iea8AbhhgGJh"
    }],
    "20250526": [{
      "title": "聖斐理‧乃立司鐸",
      "id": "1Pg52oJbqWUfUcHCC9APQmvffq0g4lSnS"
    }],
    "20250527": [{
      "title": "復活期第六周星期二",
      "id": "1qvLvO-ZsuryOhzOQG7qiW_8mOUHkDnkY"
    }],
    "20250528": [{
      "title": "復活期第六周星期三",
      "id": "1UKf2Qo-KVK287yvV6Km5NpVBKzmkR7TB"
    }],
    "20250529": [{
      "title": "復活期第六周星期四",
      "id": "1kP0T3qqPe4xHgNAdvSgC6sovW_AgmDcc"
    }],
    "20250530": [{
      "title": "復活期第六周星期五",
      "id": "1n_tg0EV18IZ08Ah7S3OoL5Vr8gfSR8k3"
    }],
    "20250531": [{
      "title": "聖母訪親",
      "id": "1qouN_omgFLp9HeqKD7IYOdHzLnPJQTMB"
    }, {
      "title": "耶穌升天節-守夜彌撒",
      "id": "1xOMkX59Aqp-ZpYUzNzxS5Ne5ptIb-7Ir"
    }]
  }, {
    "20250601": [{
      "title": "復活期第七主日耶穌升天節",
      "id": "1yhzQC0dauzuP9yJFvcaHOB1Q4DiMcKis"
    }],
    "20250602": [{
      "title": "復活期第七周星期一",
      "id": "1Smk0uy9ijs96gl48tsiyq2wuF-YqoAAw"
    }],
    "20250603": [{
      "title": "聖嘉祿‧盧安江等殉道",
      "id": "1GLS_imAnHNwry4WFt98wNU_sJO21Tenq"
    }],
    "20250604": [{
      "title": "復活期第七周星期三",
      "id": "1T58Z3UNQ9mcYc6M4fpGcbV3C0enaX4fA"
    }],
    "20250605": [{
      "title": "聖博義(玻尼法)主教殉道",
      "id": "12f8arQWqRvgE5icqqE7rX7XISJBLXYsE"
    }],
    "20250606": [{
      "title": "復活期第七周星期五",
      "id": "18sLtbfuKvr0meslYij4P2zK6kSQ7gbUn"
    }],
    "20250607": [{
      "title": "復活期第七周星期六",
      "id": "1GGVzQp9_q2_0gR3MDsY97hZs2_OFTlK4"
    }, {
      "title": "五旬節主日-聖神降臨節前夕彌撒",
      "id": "10ytEq3a421nkoef5Bj8U822VongRJxRV"
    }],
    "20250608": [{
      "title": "五旬節主日(聖神降臨節)",
      "id": "1CJFoQ_mTUUK0JSJhySNfpNsMj8nuBc4a"
    }],
    "20250609": [{
      "title": "榮福童貞瑪利亞教會之母",
      "id": "1UTw_KvviKcJsl_XqL5jocvhK-HhrIYP2"
    }],
    "20250610": [{
      "title": "常年期第十周星期二",
      "id": "1F2zsEpeB_cy_BNJpO-gyyyDHllgL7J2B"
    }],
    "20250611": [{
      "title": "聖納博(巴爾納伯)宗徒",
      "id": "1t2mgRg0kfuH7_mDYSRbHHhhGKuaa9nzO"
    }],
    "20250612": [{
      "title": "我們的主耶穌基督永恆的大司祭",
      "id": "1U52VL_VvBIKEccRnfLh4t8e1UGIRtsv3"
    }],
    "20250613": [{
      "title": "聖安道(安多尼‧巴都亞)司鐸聖師",
      "id": "1w-0q6TeCwud05qZVmRVtQ0cU-ZL7OyBP"
    }],
    "20250614": [{
      "title": "常年期第十周星期六",
      "id": "19c1u74QptI4-zhemFkgl1warBDdSOdB-"
    }],
    "20250615": [{
      "title": "常年期第十一主日天主聖三節",
      "id": "1WVYldLMOtkNbDaW3B5Tj0XzyZPDf3OhY"
    }],
    "20250616": [{
      "title": "常年期第十一周星期一",
      "id": "1sNUVnwzynpreSDo6tH4YFwtocOr2N9Q7"
    }],
    "20250617": [{
      "title": "常年期第十一周星期二",
      "id": "1ffCyiFvmhLNnFfllfz2nJx7v9fmwC9yi"
    }],
    "20250618": [{
      "title": "常年期第十一周星期三",
      "id": "1Sa95dZsItrWYdUV6X9aCLkwRMlAW7rr1"
    }],
    "20250619": [{
      "title": "常年期第十一周星期四",
      "id": "1XNcj7KYEC0tiIz-bA4zWr-YwcFKjomvY"
    }],
    "20250620": [{
      "title": "常年期第十一周星期五",
      "id": "1PaHl_nvY9HGShQMt3jmeOtRa8d9CUQrD"
    }],
    "20250621": [{
      "title": (
        "聖磊思(類思."
        + "公撒格)修士"
      ),
      "id": "1kFZwRreQosUz0oUUJkpBOxn_Afsl1qHL"
    }],
    "20250622": [{
      "title": "基督聖體聖血節",
      "id": "1EAx9Os30YVRPjl_lge4HlUbtuVUlPCxG"
    }],
    "20250623": [{
      "title": "常年期第十二周星期一",
      "id": "1VvC-0q2-v9WnUz0sGm9RZESV38RNQztE"
    }, {
      "title": "聖若翰洗者誕辰節日前夕彌撒",
      "id": "1fi9L5qwx3-CG-_0iUev_y3qQaojuQ83-"
    }],
    "20250624": [{
      "title": "聖若翰洗者誕辰",
      "id": "1Shd3O1xVwcls9sVSXLuSeeZvvJuQgIFW"
    }],
    "20250625": [{
      "title": "常年期第十二周星期三",
      "id": "1rG1gW9-kNQbxPqCv26W5w0phGq4q1Sdm"
    }],
    "20250626": [{
      "title": "常年期第十二周星期四",
      "id": "11x5IZ1Rp7UF5JvUfTxq7vdgAHq4pIYry"
    }],
    "20250627": [{
      "title": "耶穌聖心節",
      "id": "1AB9jPzSI9ci1ZTJRQtk2lzJJp0LIjOOt"
    }],
    "20250628": [{
      "title": "聖母無玷聖心",
      "id": "15kWu08AnDU2_cVI3Y87rAUVvnnCxkS1q"
    }, {
      "title": "聖伯鐸及聖保祿宗徒節日前夕彌撒",
      "id": "1GhqepymSAgoBN7zAEwOK0WGL9Vgjn16e"
    }],
    "20250629": [{
      "title": "聖伯鐸及聖保祿宗徒(節日)",
      "id": "1gTLwjJIDEbqQ6LO10lVfavIeNAoq_nTm"
    }],
    "20250630": [{
      "title": "常年期第十三周星期一",
      "id": "1EfOYN5z_k9Rvpz7R575kj802GhFv8ldn"
    }],
    "20250701": [{
      "title": "常年期第十三周星期二",
      "id": "1Xe_6xjZVJE04cn0QsypvF1v6amIoAnrD"
    }],
    "20250702": [{
      "title": "常年期第十三周星期三",
      "id": "1SZRTLietFIOgfDLWeAa4Hgc2UMZTBtfv"
    }],
    "20250703": [{
      "title": "聖多默宗徒",
      "id": "1_S7bwYVpTpXqHtJ1YKiC4zRIxqid3MSH"
    }],
    "20250704": [{
      "title": "常年期第十三周星期五",
      "id": "1Mre6pRo5CKxEccnzjrZBr38ACVPWlKE8"
    }],
    "20250705": [{
      "title": "常年期第十三周星期六",
      "id": "1QaSURfJzEv0sLldSwpFc-QQllEgs-2Dt"
    }],
    "20250706": [{
      "title": "聖趙榮司鐸及中華殉道諸聖節",
      "id": "1Masoxm63iV4GfrjNPu-m8HcFwRC94JTX"
    }],
    "20250707": [{
      "title": "常年期第十四周星期一",
      "id": "1v9ayg4uDQtAAKH2458cygskK6CW9BMKl"
    }],
    "20250708": [{
      "title": "常年期第十四周星期二",
      "id": "1FNA67CDCqXNrR38JnPmWiM2n3RlKPyfV"
    }],
    "20250709": [{
      "title": "常年期第十四周星期三",
      "id": "1L0FaHA0aY63Ig9h5MunjcYcVzrxEzRwf"
    }],
    "20250710": [{
      "title": "常年期第十四周星期四",
      "id": "10tF9h0HkutfYb2UU-kztU6kfaDosY1Mg"
    }],
    "20250711": [{
      "title": "聖本篤院長",
      "id": "1EvyKRWPgGJbBjLVnSdPP-ev0GgnKEl5m"
    }],
    "20250712": [{
      "title": "常年期第十四周星期六",
      "id": "1SfdkSj_Eu48cM6iVDZ-AxR76IYyE6tva"
    }],
    "20250713": [{
      "title": "常年期第十五主日",
      "id": "1QmFDYQMgDMAu6PHithPfOVw8RR7G8TFL"
    }],
    "20250714": [{
      "title": "常年期第十五周星期一",
      "id": "1kMYyISNEzEx1qmkPoSlBwbP4GKdO8z66"
    }],
    "20250715": [{
      "title": "聖文德主教聖師",
      "id": "1BZmytrHhaH4oSvyPM5iWutuadklkp99w"
    }],
    "20250716": [{
      "title": "常年期第十五周星期三",
      "id": "1rBa1S3YVfLe3byiuM-haQWObAoc9JXQ_"
    }],
    "20250717": [{
      "title": "常年期第十五周星期四",
      "id": "1efZbOQn3IB_cMvEKW4C5jAsjDC031T-U"
    }],
    "20250718": [{
      "title": "常年期第十五周星期五",
      "id": "1rWK7GimFj6lDSw9JsZOuGr8WGqBiPkUk"
    }],
    "20250719": [{
      "title": "常年期第十五周星期六",
      "id": "1TKDC32EEeso3s_Wd8pBMg0GXLip3ghgX"
    }],
    "20250720": [{
      "title": "常年期第十六主日",
      "id": "182I-q0dEs2R97Q3XQe40LsbE_IIG_KTT"
    }],
    "20250721": [{
      "title": "常年期第十六周星期一",
      "id": "14kKwClQwFOdI4RobDeMrovGeYHGVhjTu"
    }],
    "20250722": [{
      "title": "聖瑪麗‧德蓮(瑪利亞瑪達肋納)",
      "id": "1IdrL3aTd9ZJtGCyYUxI07PMcGfMvATqt"
    }],
    "20250723": [{
      "title": "常年期第十六周星期三",
      "id": "117e92sCaD5VgfD9YSo2aF8cHYBBXpDW_"
    }],
    "20250724": [{
      "title": "常年期第十六周星期四",
      "id": "1yKncN9bxu3DWqNmJh4WKc51H65EtMN7_"
    }],
    "20250725": [{
      "title": "聖雅格宗徒",
      "id": "1yHs15STNxKfnTM4jvLUyR-tq_NTspJoA"
    }],
    "20250726": [{
      "title": "聖雅敬及聖安納(聖母雙親)",
      "id": "1PNovxa-V7YdiEUtRMQi8SxlUzyH-Xuab"
    }],
    "20250727": [{
      "title": "常年期第十七主日(世界祖父母及長者日)",
      "id": "1M8DlIw6XPpHJLEOTXS_kXaLx-GaHGIcv"
    }],
    "20250728": [{
      "title": "常年期第十七周星期一",
      "id": "1Dap6ORICwU9gFx1i6XwB9TAxYkfsW4vQ"
    }],
    "20250729": [{
      "title": "聖曼德(瑪爾大)、 聖瑪麗(瑪利亞)及聖拉匝祿",
      "id": "1ykqiPcaRciKtrkK89n1QVOhSHyoPyI5t"
    }],
    "20250730": [{
      "title": "常年期第十七周星期三",
      "id": "1vEe-Fdd19LokaPrLZqCYhN_3SP37_Z42"
    }],
    "20250731": [{
      "title": (
        "聖納爵."
        + "羅耀拉司鐸"
      ),
      "id": "1rodVgTPqNV7K_MJOCYyHlHudn5H12l81"
    }],
    "20250801": [{
      "title": "聖雅風(亞豐索)主教聖師",
      "id": "1I9sNpyrauUfnr-twVbbBULl-8JhZd7rj"
    }],
    "20250802": [{
      "title": "常年期第十七周星期六",
      "id": "1534GbYWkrIM4YFk5M0a5jbfcm117hWu3"
    }],
    "20250803": [{
      "title": "常年期第十八主日",
      "id": "1zoNXUCDv5-kiVpl3goqbkxIGQi-AuH3o"
    }],
    "20250804": [{
      "title": "聖若翰‧衛雅(維雅內)司鐸",
      "id": "1r9ZQlN8iEZa1zIKhlA7fDZm_HOrp1l14"
    }],
    "20250805": [{
      "title": "常年期第十八周星期二",
      "id": "1U5n2sGElEBvt32gwjNfVVy-7-rR9YVZo"
    }, {
      "title": "聖母大殿奉獻日",
      "id": "13fea7sY4eZ9zmbxFNn4WTMhodiLK3HZI"
    }],
    "20250806": [{
      "title": "耶穌顯聖容",
      "id": "1V8JT3OC7aNO3jEuqWGNK0MzQQbk3dw5U"
    }],
    "20250807": [{
      "title": "常年期第十八周星期四",
      "id": "1KZ6OdCGoyy9mD58kU9JWDUouiWSukn8l"
    }],
    "20250808": [{
      "title": "聖道明司鐸",
      "id": "1NpKnjQjmcyqGKtcF5CEMe-LXaqFRCxft"
    }],
    "20250809": [{
      "title": "常年期第十八周星期六",
      "id": "1HuQPjkS3paMNEyjqhv2rLVveSHopBVVF"
    }],
    "20250810": [{
      "title": "常年期第十九主日",
      "id": "1sF6_m-yIwlVf1mWUa5h3eg9zhJcc9Rr9"
    }],
    "20250811": [{
      "title": "聖佳蘭貞女",
      "id": "1wu4ZdPhTeZVbNDY2Ncvwdn1fSZvfo0gs"
    }],
    "20250812": [{
      "title": "常年期第十九周星期二",
      "id": "1twdIaV0-QQ8A0DpacnpA2b6a2ffHrBcN"
    }],
    "20250813": [{
      "title": "常年期第十九周星期三",
      "id": "1Fz765emLFZLeL5ERZbV280xOQMNfriS9"
    }],
    "20250814": [{
      "title": "聖國柏司鐸殉道",
      "id": "1olQPRqK5P4tsv_JFKKFX-LrLrPGVRNNl"
    }],
    "20250815": [{
      "title": "常年期第十九周星期五",
      "id": "1fj8c-ssFkMY9BX2msSGyc3KjYf_PuJBE"
    }],
    "20250816": [{
      "title": "常年期第十九周星期六",
      "id": "1m54_QgrR66rUdKuhUmMqZgjIOVW_yp-d"
    }, {
      "title": "聖母蒙召升天節日前夕彌撒",
      "id": "1cCyQdsmxIXX5ZzhXdgTHr5ZkOAgguGTy"
    }],
    "20250817": [{
      "title": "常年期第二十主日聖母蒙召升天",
      "id": "12bTIewMu1X_nAWQwrKK6tA24Ic6b3v4l"
    }],
    "20250818": [{
      "title": "常年期第二十周星期一",
      "id": "1DYIhwYrkZiCKjJ1_q-g6W21qwAPPM9az"
    }],
    "20250819": [{
      "title": "常年期第二十周星期二",
      "id": "1sKUO0shzexsnd5MLFjzoVxuJKiYgfPDG"
    }],
    "20250820": [{
      "title": "聖納德(伯爾納鐸)院長聖師",
      "id": "14DkjEpdQXPxHoVVwDN3__81DoNaZP-Hg"
    }],
    "20250821": [{
      "title": "聖碧岳(比約)十世教宗",
      "id": "1pW8TrXG4fuObaunuSUFSaAZa4sbUl9eb"
    }],
    "20250822": [{
      "title": "聖母元后",
      "id": "1QmaoXbKIrIKnW8l71SW8xWwEvuqJ01Dj"
    }],
    "20250823": [{
      "title": "常年期第二十周星期六",
      "id": "1pCv3r7VqXIAsGCStzo_6fkRmy3bFHDMf"
    }],
    "20250824": [{
      "title": "常年期第二十一主日",
      "id": "1DUvBDbtjPQGr-s-Ju_6zaA7YggnHCtn7"
    }],
    "20250825": [{
      "title": "常年期第二十一周星期一",
      "id": "1LGsc5ukXZSIvMQ7VShjEJWhAezg3s50v"
    }],
    "20250826": [{
      "title": "常年期第二十一周星期二",
      "id": "1cAvnb_3uDV9v93nSQ8MLmSB2DCjn_6mv"
    }],
    "20250827": [{
      "title": "聖曼妮(莫尼加)",
      "id": "15IFstxqixklLQMj1jMw5Kkn013s5WHlI"
    }],
    "20250828": [{
      "title": "聖思定(奧斯定)主教聖師",
      "id": "15eyz3gYHfHajxhJCIAR9SENqkzJx6WXl"
    }],
    "20250829": [{
      "title": "聖若翰洗者蒙難",
      "id": "1OdCDw_lEJQNx5cFdoRm6pCWXei-MR6vX"
    }],
    "20250830": [{
      "title": "常年期第二十一周星期六",
      "id": "1HYFnMWBselel81TZ9wcAO9cn5gk_fjI-"
    }],
    "20250831": [{
      "title": "常年期第二十二主日",
      "id": "1ARhHva71dlz_m8srpdVsjc2g1SC8VW1D"
    }]
  }, {
    "20250901": [{
      "title": "常年期第二十二周星期一",
      "id": "1u1iA8FnIbcUza6zWbN6etn1BGo25CsP-"
    }, {
      "title": "世界受造界祈禱日",
      "id": "1V44dRzUvpbEA5C-bJLY-p1zFAtEQ41M9"
    }],
    "20250902": [{
      "title": "常年期第二十二周星期二",
      "id": "1Sf3wnIYIzssZ6Og7Jvz-eHCPC0ElqC5l"
    }],
    "20250903": [{
      "title": "大聖國瑞(額我略一世)教宗聖師",
      "id": "1NMoGKYM24sYr9nKQlqpxQBSyqlsk9x9b"
    }],
    "20250904": [{
      "title": "常年期第二十二周星期四",
      "id": "1vNft5d_bC7x8au7RdezhspRm8hNqFZm9"
    }],
    "20250905": [{
      "title": "常年期第二十二周星期五",
      "id": "1bUfvq9OjSPwkj0nxe9C8Hsd03qNCT7hb"
    }],
    "20250906": [{
      "title": "常年期第二十二周星期六",
      "id": "1GqtZ2IT4UBGlXLUOBeriu5Z6b3-TI-hc"
    }],
    "20250907": [{
      "title": "常年期第二十三主日",
      "id": "1YeJNnH-UUcUTFBp6PcDjf-Fo-C6zfbos"
    }],
    "20250908": [{
      "title": "聖母誕辰",
      "id": "1NKAvn0SPHX3G4nPYcWOt0TWNwwHdCW8y"
    }],
    "20250909": [{
      "title": "常年期第二十三周星期二",
      "id": "17vKp8CqHgUMbjFbZOULq_Rng899OJgqP"
    }],
    "20250910": [{
      "title": "常年期第二十三周星期三",
      "id": "1_IFeqdMnjb8gedEzxlri9q8Aj2HX3XSl"
    }],
    "20250911": [{
      "title": "常年期第二十三周星期四",
      "id": "1a93n4faIsWew-dgG962GSBiQJUiLSW0b"
    }],
    "20250912": [{
      "title": "常年期第二十三周星期五",
      "id": "1NhNXK-6OnUyI4nA9G8Hy03nwn27lUI__"
    }, {
      "title": "聖母瑪利亞聖名",
      "id": "1Ba65Hz5UlUyYXgMvU6D-cqqBqeUpRqtI"
    }],
    "20250913": [{
      "title": "金口聖若望主教聖師",
      "id": "1EmlzhV4tIOVAlmsHljf1oUfhZpm_4jmS"
    }],
    "20250914": [{
      "title": "常年期第二十四主日光榮十字聖架",
      "id": "1x1V7vUgthfO9gEX6XwOScIc4SBjB27d2"
    }],
    "20250915": [{
      "title": "痛苦聖母",
      "id": "1DqmMWmfyOpXj42A6oKvnPIdBxMSmLDLU"
    }],
    "20250916": [{
      "title": "聖高略教宗及聖啟廉主教殉道",
      "id": "1OgPgvvGa6mM9D9PbuKmEQUnhgT8fkmI4"
    }],
    "20250917": [{
      "title": "常年期第二十四周星期三",
      "id": "1L51CMlx8Hnav7OCzGFX2KDF56u_KGv2z"
    }],
    "20250918": [{
      "title": "常年期第二十四周星期四",
      "id": "1-Lk55BpxpK04NM9vaI5iH-agXLrQwdnx"
    }],
    "20250919": [{
      "title": "常年期第二十四周星期五",
      "id": "1mVchxtgJi_Iya_npKvA6P-9WCj69I28Q"
    }],
    "20250920": [{
      "title": "聖金大建(安德)司鐸及同伴殉道",
      "id": "1PhYOhJ6JVanlnGfii6vQlCamS0_e7dPT"
    }],
    "20250921": [{
      "title": "常年期第二十五主日",
      "id": "13nZSNFUDxFYppUbN4eXxBklSr2sRXkCz"
    }],
    "20250922": [{
      "title": "常年期第二十五周星期一",
      "id": "1CcHRQjlwfY9dXJc8Nk6ZJtowzZCDRIB-"
    }],
    "20250923": [{
      "title": "聖碧岳‧庇特來(畢奧)司鐸",
      "id": "1K5_FRIdOEftsP-aqSLwybv1t-RUX-QIK"
    }],
    "20250924": [{
      "title": "常年期第二十五周星期三",
      "id": "1lM9x06Yjscrt7x6Xk-R-M-o_LRjWy6n6"
    }],
    "20250925": [{
      "title": "常年期第二十五周星期四",
      "id": "18VFfTp4d9kzSsW1ZkFCpFSjMlD870R2E"
    }],
    "20250926": [{
      "title": "常年期第二十五周星期五",
      "id": "1Sw2_jSWyUBf-sFj3Gynqhgc906h64TiS"
    }],
    "20250927": [{
      "title": "聖文生‧德保司鐸",
      "id": "1ojgAggZaC24QeItVH9DVVpr8JQLbwFVe"
    }],
    "20250928": [{
      "title": "常年期第二十六主日",
      "id": "1eGoli_RodmpXhgEvMuivrLgemAueaa8s"
    }],
    "20250929": [{
      "title": "聖彌格、聖佳播、 聖來福總領天使",
      "id": "1Z1QkBnHtJMWiWjeyY9CKKTXZ6XZC0t1Y"
    }],
    "20250930": [{
      "title": "聖業樂(熱羅尼莫)司鐸聖師",
      "id": "1fmJtV06MM5azwPjTQ4mjWiJhnlmTzOfy"
    }],
    "20251001": [{
      "title": "聖德蘭‧里修(小德蘭)貞女聖",
      "id": "15HnTXZAk4UF85rng-hnGA-VR7aIOXmWE"
    }],
    "20251002": [{
      "title": "護守天使",
      "id": "1Pwu6lzIo4SOD2LI6bAxMZK1ofc4NZSPN"
    }],
    "20251003": [{
      "title": "常年期第二十六周星期五",
      "id": "1vPZqFwW3l4ui9PGZyFacgSV3uOiIcT8N"
    }],
    "20251004": [{
      "title": "聖方濟‧亞西西",
      "id": "1xFQkn6GR5tcZlg3N__YYEaXLAXP_EDZM"
    }],
    "20251005": [{
      "title": "常年期第廿七主日",
      "id": "1tiaAnuIEdfr9EtqVWbcWYYALiL_MDlFD"
    }],
    "20251006": [{
      "title": "常年期第二十七周星期一",
      "id": "14hiaIEMzoYvkcZODH80Arv3gkb5G4yxH"
    }],
    "20251007": [{
      "title": "玫瑰聖母",
      "id": "136xKFi7jEWsmLXxR-rvsdUkSgXkysFZI"
    }],
    "20251008": [{
      "title": "常年期第二十七周星期三",
      "id": "1tLu90jjuSGaOSGCBII-4e3yaSlK_kWDy"
    }],
    "20251009": [{
      "title": "常年期第二十七周星期四",
      "id": "1oSNG-MFPI3rr6To65YYa79aZJvHed0ef"
    }],
    "20251010": [{
      "title": "常年期第二十七周星期五",
      "id": "1SI0I6JcVQGn1sW_FvLPksF8M_FOeqS6s"
    }],
    "20251011": [{
      "title": "常年期第二十七周星期六",
      "id": "1DxYONN2RRqgl5cxmJ571XQ_Ypf8EFjKU"
    }, {
      "title": "聖若望廿三世教宗自由紀念日",
      "id": "1DmPOrggp0fld85DqIGGAm4jF9IvEIIy-"
    }],
    "20251012": [{
      "title": "常年期第廿八主日",
      "id": "1WdT4gop5g8cubkr9it9yxXfW4p8_vrLr"
    }],
    "20251013": [{
      "title": "常年期第二十八周星期一",
      "id": "1Q1qLTAkTU5o5y697p3TJcdFVz1HpUSl3"
    }],
    "20251014": [{
      "title": "常年期第二十八周星期二",
      "id": "1A6juuP-5k_e8fY562LlX6UKCVeEjh7MF"
    }],
    "20251015": [{
      "title": "聖耶穌德蘭‧雅維拉(大德蘭)貞女聖師",
      "id": "1ow0j9hzcdjzn7R2F5RK9oFM4IEf44TKD"
    }],
    "20251016": [{
      "title": "常年期第二十八周星期四",
      "id": "13Io7G0HvhKJFqVcOxlDsUp7sursjQny3"
    }],
    "20251017": [{
      "title": "聖納爵‧安底約主教殉道",
      "id": "1BQ-BfybTxxRNg6otX0WVHx_4Ihc9GpQV"
    }],
    "20251018": [{
      "title": "聖路加聖史",
      "id": "12kR4KTS3EyjWSGYqZumdSUPTpjc4R_zS"
    }],
    "20251019": [{
      "title": "常年期第廿九主日",
      "id": "1ETLbKiexvwpoUuO09fKB-_LHJUpRP3Ww"
    }, {
      "title": "傳教節",
      "id": "1S7IfRWXCBkIyW_0UlRWdlyaSLuHWywem"
    }],
    "20251020": [{
      "title": "常年期第二十九周星期一",
      "id": "1fUt5E1ufI-hU9rWOm_d6XtzxS7BS4uaS"
    }],
    "20251021": [{
      "title": "常年期第二十九周星期二",
      "id": "1BLuftl4b5Y1NqHWSoDAAvQdvwduFbs04"
    }],
    "20251022": [{
      "title": "常年期第二十九周星期三",
      "id": "1re3HFeSmqhU-8akZijv1rMoKphVf_z35"
    }],
    "20251023": [{
      "title": "常年期第二十九周星期四",
      "id": "1-iiwLEqDmNmvL2QFW_mU6blmAxz4IALC"
    }],
    "20251024": [{
      "title": "常年期第二十九周星期五",
      "id": "12wuyuKp2TfGvTENa57hZ8G68YKj6jWSH"
    }],
    "20251025": [{
      "title": "常年期第二十九周星期六",
      "id": "1L4vLeA9JxMCavCqKjpUiuU0HOf1D7vhF"
    }],
    "20251026": [{
      "title": "常年期第三十主日",
      "id": "18eo43569Y-UwBBdyyfQtOqISYG6IC27z"
    }],
    "20251027": [{
      "title": "常年期第三十周星期一",
      "id": "1hW3d0dRF7haxDgyNPlcVneN_ESP4Gcib"
    }],
    "20251028": [{
      "title": "聖西滿及聖達德(猶達)宗徒",
      "id": "1z9VTgqawXfygI05uzqzmYm-5fv2_Fq7j"
    }],
    "20251029": [{
      "title": "常年期第三十周星期三",
      "id": "1vDd7wcmWMoljAANPHP-k9E6JZGvZ9C-L"
    }],
    "20251030": [{
      "title": "常年期第三十周星期四",
      "id": "1Srv_JsFZm5fNBuOi0s4kL9pGCavhVu-e"
    }],
    "20251031": [{
      "title": "常年期第三十周星期五",
      "id": "1OSMQ_e3EmBJSyp9arvIGMcJzGJOOHJa0"
    }],
    "20251101": [{
      "title": "諸聖節",
      "id": "1EjEZDEYNcVko2US27FIzqVqLcjnaJwVd"
    }],
    "20251102": [{
      "title": "常年期第卅一主日追思已亡第一式",
      "id": "19JkXOqdlmm2SLXXNMj2Fmx00HnmnbrP3"
    }, {
      "title": "第二式",
      "id": "1QL79X-xSOHASQpUGQCLYBIF5Wti2tZGV"
    }, {
      "title": "第三式",
      "id": "1MFeLPypePsyWzoVKKteekj5ryFQjTLAL"
    }],
    "20251103": [{
      "title": "常年期第三十一周星期一",
      "id": "1iuFYPqSz3bSZpOQpCnapgGbOlRFBwyC2"
    }],
    "20251104": [{
      "title": "聖嘉祿‧鮑榮茂主教",
      "id": "1DGPEoQAiSA4EGVtH4r7VngFWTtsF5v4W"
    }],
    "20251105": [{
      "title": "常年期第三十一周星期三",
      "id": "10iiDFwwZUExIA-QbOdSUM4U0jnKanM0f"
    }],
    "20251106": [{
      "title": "常年期第三十一周星期四",
      "id": "1KM_y2-5fRDiD9R5Vj9lX9hbhzLd7txOy"
    }],
    "20251107": [{
      "title": "常年期第三十一周星期五",
      "id": "1S2fNqnVRgTYWFadooMG4-UyB6tsp4hu8"
    }],
    "20251108": [{
      "title": "常年期第三十一周星期六",
      "id": "1u3LtuMK-eWSqK_RocVRBrKGKaZo72IZk"
    }],
    "20251109": [{
      "title": "常年期第卅二主日拉特朗聖殿奉獻日",
      "id": "1boYohi_skJMfugynAWugWAicHwIwFLiO"
    }],
    "20251110": [{
      "title": "聖良一世教宗聖師",
      "id": "1EufoUTKKCu0EHr0tkiPsIMEgN3YwMYge"
    }],
    "20251111": [{
      "title": "聖瑪定‧都爾(瑪爾定)主教",
      "id": "1LczX8oPcJP-X7kkAp13qgbI8aT5zgkk9"
    }],
    "20251112": [{
      "title": "聖樂山(若撒法)主教殉道",
      "id": "11dbOdiCFvHbkwwhm6D4pAYrc1TpsYocs"
    }],
    "20251113": [{
      "title": "常年期第三十二周星期四",
      "id": "15zvLE8-olKLw128mROVak5fxW9p9PxgW"
    }],
    "20251114": [{
      "title": "常年期第三十二周星期五",
      "id": "11yyQTwNPPvkfx5flQrPnTsvWc9QHxaB6"
    }],
    "20251115": [{
      "title": "常年期第三十二周星期六",
      "id": "1KAuGJofwQxdGPgajrJdvv-ZwP6vKkT9I"
    }],
    "20251116": [{
      "title": "常年期第卅三主日",
      "id": "1Nd-0P_iOi7Qvc2ugL2zLHfDvN45CkjIx"
    }],
    "20251117": [{
      "title": "聖麗莎‧匈牙利聖婦會士",
      "id": "1YI_tYa6Qr-OTPw16QzEAE9RWurCdv1sO"
    }],
    "20251118": [{
      "title": "常年期第三十三周星期二",
      "id": "1bxnYYeuMe5Xmc7rUFCGaS3ZWqPLZKHdS"
    }, {
      "title": "聖伯鐸及聖保祿大殿奉獻日",
      "id": "14ms9a4CMVvy-8UwyvDkyIwCckQ9NC8LY"
    }],
    "20251119": [{
      "title": "常年期第三十三周星期三",
      "id": "1XIKpb3FG-ifN6mh8kQBbr-s5pmMSW-iO"
    }],
    "20251120": [{
      "title": "常年期第三十三周星期四",
      "id": "1T-cFwU4evLSMjPgv-zb1cMzSizhMWWJ5"
    }],
    "20251121": [{
      "title": "聖母奉獻日",
      "id": "1UJYw_lxC1fqZSXu4oLIZwioxu23J_Hdo"
    }],
    "20251122": [{
      "title": "聖采琪(則濟利亞)貞女殉道",
      "id": "1nrT9IhdvRwbtUdlvbGfwW5Lm53N4THf8"
    }],
    "20251123": [{
      "title": "常年期第卅四主日基督普世君王節",
      "id": "1vxN8CdtC4jGuUHlNUl5NoRxfcxC4gFRs"
    }],
    "20251124": [{
      "title": "聖永樂(安德)司鐸及同伴殉道",
      "id": "1Bzvj3ax28QVzmmGIBxELGqA5gsGdTzZ5"
    }],
    "20251125": [{
      "title": "常年期第三十四周星期二",
      "id": "15DMz0iOOc7cHgJx4R6MQ03HCxfluQsSh"
    }],
    "20251126": [{
      "title": "常年期第三十四周星期三",
      "id": "1iWR5dQOwl5zfl0mpXn1k56u5m1l3s3V4"
    }],
    "20251127": [{
      "title": "常年期第三十四周星期四",
      "id": "1viRl-pdt8xp9O1IvNUf-1Yq1VJid_MVR"
    }],
    "20251128": [{
      "title": "常年期第三十四周星期五",
      "id": "17HcpIh4aBCyw3no_1u8vdEJl4r5cv-sf"
    }],
    "20251129": [{
      "title": "常年期第三十四周星期六",
      "id": "10c3OUuGMAQFztJsJVePHkRSQ-MZcOeg1"
    }],
    "20251130": [{
      "title": "將臨期第一主日",
      "id": "1nLa6uleH7HwppYNbFYpKXuj2KgYq6ZVl"
    }]
  }, {
    "20251201": [{
      "title": "將臨期第一周星期一",
      "id": "1ZkAy6phNL_ABcb6kq8uOxls20qQIg1k5"
    }],
    "20251202": [{
      "title": "將臨期第一周星期二",
      "id": "1Pis7f0SfQYfuH2sTx1t0IdbbktJ79P3X"
    }],
    "20251203": [{
      "title": (
        "聖方濟."
        + "薩威司鐸 ( 傳教區主保 )"
      ),
      "id": "1LL5kb7J2uVt7NVEmMpgD4F_pDqywZFTR"
    }],
    "20251204": [{
      "title": "將臨期第一周星期四",
      "id": "1JBQ_tk7pBsqtEqdwFAMxisZWza_s_BI-"
    }],
    "20251205": [{
      "title": "將臨期第一周星期五",
      "id": "1CQwo0APz7LmFt7OXkWwmF4FapmeYLqxu"
    }],
    "20251206": [{
      "title": "將臨期第一周星期六",
      "id": "1Guwm4nE_GBL5XLVHj5ImELp-UqtBmpQS"
    }],
    "20251207": [{
      "title": "將臨期第二主日",
      "id": "1QFLrPPz4ph0zSkK3NwkZh5JaAqeR5GzB"
    }],
    "20251208": [{
      "title": "聖母始胎無原罪節",
      "id": "1Kvs87vXUreTWYXHKYOtrtzBr2gYZdp05"
    }],
    "20251209": [{
      "title": "將臨期第二周星期二",
      "id": "1BqRv6DxhMJtLTfJ-xV79wZsj_yTCceVi"
    }],
    "20251210": [{
      "title": "將臨期第二周星期三",
      "id": "1WPNqY5x6qUuJtNo3ISMear-piZIIqm-p"
    }, {
      "title": "洛雷托聖母",
      "id": "1yTy2Q3b1t04qxt6iE87u51g6n2CivQJO"
    }],
    "20251211": [{
      "title": "將臨期第二周星期四",
      "id": "1KgYQg-mf_vMttzaQVt6DZr6LdYx6SjUz"
    }],
    "20251212": [{
      "title": "將臨期第二周星期五",
      "id": "1Oqp8ZpQDo6_eaIh2A3bF94Cc4vJxmCiZ"
    }],
    "20251213": [{
      "title": "聖璐琪(路濟亞) 貞女殉道",
      "id": "14B2nHRo9OajiKrLlVUImlVGMfvf59UI4"
    }],
    "20251214": [{
      "title": "將臨期第三主日 (喜樂主日)",
      "id": "1ir1rqSmsYAKDhUpd45ppBvlQ88LFuQWb"
    }],
    "20251215": [{
      "title": "將臨期第三周星期一",
      "id": "1rcFaY2SOKjnpv55oiuYcNeVi8Zz_Pwsp"
    }],
    "20251216": [{
      "title": "將臨期第三周星期二",
      "id": "1Elw_-nqhl1BD8Klsj7-PDWq-nhs2RHiY"
    }],
    "20251217": [{
      "title": "將臨期第三周星期三",
      "id": "1-BIpTqmOmn9_HZr-1mFwElOgph8rqd88"
    }],
    "20251218": [{
      "title": "將臨期第三周星期四",
      "id": "1o_LHqTTrqrQr2fCWRS-ZtNUCLQpUoAa4"
    }],
    "20251219": [{
      "title": "將臨期第三周星期五",
      "id": "1nrL1gnt3tdvUq0BUiYNt-kfbJZ-9SUjj"
    }],
    "20251220": [{
      "title": "將臨期第三周星期六",
      "id": "1x9TvddJLFEMICV-3GPVtkRG1512Kh4dC"
    }],
    "20251221": [{
      "title": "將臨期第四主日",
      "id": "1KdYxgdGt8tvNuXYKrsgexScZ1PaBFaZJ"
    }],
    "20251222": [{
      "title": "將臨期第四周星期一",
      "id": "1sMXetkc-U0nwV9ZhySDaMtVXq5C3kCBA"
    }],
    "20251223": [{
      "title": "將臨期第四周星期二",
      "id": "1HLMFhegCZ6ASJddlt1iqnfkrqNPh0IvR"
    }],
    "20251224": [{
      "title": "將臨期第四周星期三",
      "id": "1FdGy1vcGvyScg-uTU8Ku-ahJz-WnDAS9"
    }, {
      "title": "聖誕節前夕(守夜)彌撒",
      "id": "1inBtEIWEU9eC35ToPbPpj-hJxA4xosys"
    }],
    "20251225": [{
      "title": "聖誕節-子時彌撒",
      "id": "1nr3302X2uEOcfm02BYPuLtAi-DUf5qx4"
    }, {
      "title": "聖誕節-黎明彌撒",
      "id": "1ewZBLN3msVd0FnOdZQkU-OWItHBMP0NF"
    }, {
      "title": "聖誕節-天明彌撒",
      "id": "1Zxp1Rfkvr8gkyimDi3AJRgvMW1uZLxN4"
    }],
    "20251226": [{
      "title": "聖德範(斯德望)",
      "id": "1Xivvl4elw4p9vnux7RVFMQzb4GXmstWy"
    }],
    "20251227": [{
      "title": "聖若望宗徒聖史",
      "id": "1NDWvh8vo_2o5_5faZL1R5LTZ6zVQaAOz"
    }],
    "20251228": [{
      "title": "聖家節",
      "id": "1Ov77uKPcuneFVA-POo6KLg5wAMQdjn1e"
    }],
    "20251229": [{
      "title": "聖誕八日慶期第五日",
      "id": "1NmblkxC9yMBTjBE1H-_S03DjPdHd11Lf"
    }],
    "20251230": [{
      "title": "聖誕八日慶期第六日",
      "id": "1bYhZtC57pNfvACmOalfC84fSUgEC7AOZ"
    }],
    "20251231": [{
      "title": "聖誕八日慶期第七日",
      "id": "1bG6-Qj0Vu86dW4SrWTI7GlPlQzl-7LiV"
    }],
    "20260101": [{
      "title": "天主之母聖瑪利亞(世界和平日)",
      "id": "1sYdeNfFz6HBd7tWSlUPHV9sMduAW7XtK"
    }],
    "20260102": [{
      "title": (
        "聖西略及聖國瑞."
        + "納祥 主教聖師"
      ),
      "id": "1mFS3hBNM5sN36vdbcJ8ZmVcXM-fzUDn-"
    }],
    "20260103": [{
      "title": "聖誕期平日星期六",
      "id": "1Nvcob9jut1boC1J-fPlli_tEbxq-Ee6U"
    }, {
      "title": "主顯節 前夕彌撒",
      "id": "1fMz9AAxGSkxCacq221r9FWCskb8F601i"
    }],
    "20260104": [{
      "title": "主顯節",
      "id": "1DXKHftWweiMgmwqvksDMGiV77WCYQ-gF"
    }],
    "20260105": [{
      "title": "主顯節後星期一",
      "id": "1GeUJ9O9wrjIqGFWtcmiKIT8O3AFbJqwn"
    }],
    "20260106": [{
      "title": "主顯節後星期二",
      "id": "10iRv8PZJcZOA0A5DY5UZ-uVzZSHYl8I4"
    }],
    "20260107": [{
      "title": "主顯節後星期三",
      "id": "1NGxqnwTGltd_muRONtsXPB3whdGJAYnD"
    }],
    "20260108": [{
      "title": "主顯節後星期四",
      "id": "1Tvf2txunx4fbwBk5Je2zopXk6yiWrgrg"
    }],
    "20260109": [{
      "title": "主顯節後星期五",
      "id": "1Ng3HREKPyCBwOF0clczWCVDAviZpZ7Yy"
    }],
    "20260110": [{
      "title": "主顯節後星期六",
      "id": "1C4CACjOmrhFPs8GqZT8_oducuishC1vH"
    }],
    "20260111": [{
      "title": "主受洗節",
      "id": "1VbHa5sOFWNRrIFcV1ns2tF2Dji5J1W5x"
    }],
    "20260112": [{
      "title": "常年期第一周星期一",
      "id": "1w-8m-he5i6UNQjk1x0qGgPbUc2Wy3Ntu"
    }],
    "20260113": [{
      "title": "常年期第一周星期二",
      "id": "1Xd9UMHxVLkMqAmAVT1mpcnt4mRrtSGyV"
    }],
    "20260114": [{
      "title": "常年期第一周星期三",
      "id": "1MzdUJh4inzt5KX44CHGjDcJ0qRob_8nv"
    }],
    "20260115": [{
      "title": "常年期第一周星期四",
      "id": "1-3Z_6Q5ebfvgUb_5t4XqumBcuGwb4nuF"
    }],
    "20260116": [{
      "title": "常年期第一周星期五",
      "id": "1fWPyNucOjD5hcVKH5kxdhvu_5jt9fkLm"
    }],
    "20260117": [{
      "title": "聖安當院長",
      "id": "1CROyD6FtlQlBDxI7s2-UT6JvKsQrX8ge"
    }],
    "20260118": [{
      "title": "常年期第二主日",
      "id": "1koCqNXGYQwzVOOdcp8livZjXruowjDkB"
    }],
    "20260119": [{
      "title": "常年期第二周星期一",
      "id": "1Gaizoko4T-pAEOEFAOmJTPpZ3jwdMbsB"
    }],
    "20260120": [{
      "title": "常年期第二周星期二",
      "id": "1817hapt0WfTx8cOJDydbUpR1uV0FsDwu"
    }],
    "20260121": [{
      "title": "聖雅妮 ( 依搦斯 ) 貞女殉道",
      "id": "1tjbVF2VIASd2ULhbM5R-YMWi3T_Eoy5Z"
    }],
    "20260122": [{
      "title": "常年期第二周星期四",
      "id": "1Oz-3rrVHvuSgeUzlHMJUAF8tbGv-eKY0"
    }],
    "20260123": [{
      "title": "常年期第二周星期五",
      "id": "1BHDsB0jkWKE4T_0ASWLJPKUZXn60sit-"
    }],
    "20260124": [{
      "title": (
        "聖方濟."
        + "沙雷主教聖師"
      ),
      "id": "18IUmkA9zcme2jLP4QOqAUHlWJPxrgz3i"
    }],
    "20260125": [{
      "title": "常年期第三主日",
      "id": "1lWlxjY272I8JwWse4ckCa92lgwoy1rwA"
    }],
    "20260126": [{
      "title": "聖弟茂德及聖迪德(弟鐸)主教",
      "id": "1mI4hO0G4K6wiDspPJXmWDDvwAu_WTule"
    }],
    "20260127": [{
      "title": "常年期第三周星期二",
      "id": "1e-0aB-dI9-z7QdT-JvNxBk13OzGS0Vz0"
    }],
    "20260128": [{
      "title": "聖道茂(多瑪斯‧亞奎納)司鐸聖師",
      "id": "1jXHkEYL-WVgYhuGEOFzXB5JEoPSNOjUv"
    }],
    "20260129": [{
      "title": "常年期第三周星期四",
      "id": "1eulWnVmDXjF2r0ne0Ffzub8soAsqHNOd"
    }],
    "20260130": [{
      "title": "真福雷永明司鐸",
      "id": "1ws44SXfmgh5sSTqGedtptPhI29fcd9VK"
    }],
    "20260131": [{
      "title": (
        "聖若望."
        + "鮑思高司鐸"
      ),
      "id": "1rHwBbuNF_ydxiZDjNUtpEfCYRyJqyls0"
    }],
    "20260201": [{
      "title": "常年期第四主日",
      "id": "1Y7j0xx67aCykflDGuXPb5-OpdfwV9Snw"
    }],
    "20260202": [{
      "title": "獻耶穌於聖殿",
      "id": "1b1qMtpqDDD49978sDJ5J-CEE03e0XIsY"
    }],
    "20260203": [{
      "title": "常年期第四周星期二",
      "id": "1NnPMh2wJLkrleTop-PTAtUKBDw11SHrL"
    }],
    "20260204": [{
      "title": "常年期第四周星期三",
      "id": "1TivfDt2Kz4LsQECAJOLmmzrK1A7Iz40U"
    }],
    "20260205": [{
      "title": "聖佳德貞女殉道",
      "id": "1jDhniRmklzYng1Bewji10uxDXV0OamD5"
    }],
    "20260206": [{
      "title": (
        "聖鄭安道及聖保祿."
        + "三木等殉道"
      ),
      "id": "1Nos8DrZWDH_IPF7e1tzeo_AzP_X-nRRI"
    }],
    "20260207": [{
      "title": "常年期第四周星期六",
      "id": "1YEjbWuxnG35UWzw_4qPvtx7ejYEdK75U"
    }],
    "20260208": [{
      "title": "常年期第五主日",
      "id": "1s1alYe4FMyji6_ATnAXs1b4aEMwcI1fP"
    }],
    "20260209": [{
      "title": "常年期第五周星期一",
      "id": "1qYR29lj4n3syiMmAaZ796nRN36Y9aWAr"
    }],
    "20260210": [{
      "title": "聖思嘉貞女",
      "id": "1BOWipCafcbJaS-pWWnqVhNBzDy4qyZtV"
    }],
    "20260211": [{
      "title": "常年期第五周星期三",
      "id": "1r-no8hrr6fSnrYju2QxVh2SL04i-NF1p"
    }, {
      "title": "露德聖母",
      "id": "14oq9siX3BNkBCq5PLM2dLUZ0usM6LFsj"
    }],
    "20260212": [{
      "title": "常年期第五周星期四",
      "id": "1Vw_AQRn7WYg7mxt1yQPXn7oXGEq6Chwq"
    }],
    "20260213": [{
      "title": "常年期第五周星期五",
      "id": "17y5uSoSF70076y-Q2tMetIxkq7oAdE41"
    }],
    "20260214": [{
      "title": "聖啟祿隱修士及聖默道主教",
      "id": "1XdhT8-fYrVBzSEk7iep6fHw-cv22dB-a"
    }],
    "20260215": [{
      "title": "常年期第六主日",
      "id": "11Smnf1Jwi2MUVW8kPkimKK2HbgcofqQ0"
    }],
    "20260216": [{
      "title": "常年期第六周星期一",
      "id": "1pe89yO5LQqQnUEjzlmpYbSFGjPpt5SO-"
    }],
    "20260217": [{
      "title": "常年期第六周星期二",
      "id": "1m4yQx4GsrEOlMCVyU6vU2ZtWhkMbtoLh"
    }, {
      "title": "春節(農曆新年)",
      "id": "1eBbvyTy2QFTTt7bnHvdw0Z175KaG1ffE"
    }],
    "20260218": [{
      "title": "聖灰禮儀日",
      "id": "1-hSnYDUJSZL-IMj74w42MjdYUeH5quuS"
    }],
    "20260219": [{
      "title": "聖灰禮儀後星期四",
      "id": "1irHoXK2SE-QOkJBK6lQX1KAYit4R77zu"
    }],
    "20260220": [{
      "title": "聖灰禮儀後星期五",
      "id": "1idPqriu6uSicTHi5APdwzGJZmM0zQ4Jo"
    }],
    "20260221": [{
      "title": "聖灰禮儀後星期六",
      "id": "1vGqG22GsyepUKqem0VJg0AjvXoNYGR49"
    }],
    "20260222": [{
      "title": "四旬期第一主日",
      "id": "10EN8Wr42F36tQKBEoOCnafJaZGMu2K3D"
    }],
    "20260223": [{
      "title": "四旬期第一周星期一",
      "id": "1VdeO3OJfxmH8qQJkzFO3RZq9-tOI99N0"
    }],
    "20260224": [{
      "title": "四旬期第一周星期二",
      "id": "1dFlUqKHhTnrmo6gbzKgTWZv7x1gXPGuv"
    }],
    "20260225": [{
      "title": "四旬期第一周星期三",
      "id": "1T01HaK_I8cIZ_6lJwQOKH_twTuoI1O_a"
    }],
    "20260226": [{
      "title": "四旬期第一周星期四",
      "id": "1Af0Gq4rln24_czg4EM0fq45cxdXpHTGY"
    }],
    "20260227": [{
      "title": "四旬期第一周星期五",
      "id": "1qtrl9BZ_72xnNRnycdd17StQ_yVPn7eY"
    }],
    "20260228": [{
      "title": "四旬期第一周星期六",
      "id": "1o_zNY7xkit7-Jk3vrxStiIhTdYLkY2ta"
    }]
  }, {
    "20260301": [{
      "title": "四旬期第二主日",
      "id": "1_QySnvTNcy_64rM6PHIE9hD4YgCuXPiW"
    }],
    "20260302": [{
      "title": "四旬期第二周星期一",
      "id": "1SzydbUfT_8QCsfSSXqJ8oRqhotOxIfWk"
    }],
    "20260303": [{
      "title": "四旬期第二周星期二",
      "id": "1zVy8OpxukHdSnixTyzlmwNZdID2U6Cqu"
    }],
    "20260304": [{
      "title": "四旬期第二周星期三",
      "id": "1UpOHCtEPU4mjAqK0s7s4R4aMVJWp33zH"
    }],
    "20260305": [{
      "title": "四旬期第二周星期四",
      "id": "1grDEQiS4pDDm1OhPgmbUEIwkzxhk0Z19"
    }],
    "20260306": [{
      "title": "四旬期第二周星期五",
      "id": "1D3Y_qxet5SdNuk0bxzEewIftA_56LykM"
    }],
    "20260307": [{
      "title": "四旬期第二周星期六",
      "id": "1km9XHa8lBQexf05ihEFbO0LFe6PWl7eB"
    }],
    "20260308": [{
      "title": "四旬期第三主日",
      "id": "1U8n3HGLSxalOabtwUDtTEXdznbEPR_s9"
    }],
    "20260309": [{
      "title": "四旬期第三週星期一",
      "id": "1kZF6HsjEHiEdeH_LwwmkI3E5xs6y-79c"
    }],
    "20260310": [{
      "title": "四旬期第三周星期二",
      "id": "147cwPDdBpN6UjQVFadWtssK5xmBbxDGL"
    }],
    "20260311": [{
      "title": "四旬期第三周星期三",
      "id": "1Oz65WE7J1ULtL4KoXM3SyUSGBsXy_ulO"
    }],
    "20260312": [{
      "title": "四旬期第三周星期四",
      "id": "1R8wPEQm9wsx8StDVsrJYVrL94NqXARlb"
    }],
    "20260313": [{
      "title": "四旬期第三周星期五",
      "id": "1H4kKabANFWh1Xdnukt3GnsKjZ6h2TSGY"
    }],
    "20260314": [{
      "title": "四旬期第三周星期六",
      "id": "1s2vBzVoEe_vQrhPfXUjELD-NcfUMvhd4"
    }],
    "20260315": [{
      "title": "四旬期第四主日",
      "id": "1TIxZJWs2PT2PV2lH6-SYiavUMq37uV2P"
    }],
    "20260316": [{
      "title": "四旬期第四周星期一",
      "id": "1xHmPvfH-31RiW_xMZc5l-nfp13J0zFoC"
    }],
    "20260317": [{
      "title": "四旬期第四周星期二",
      "id": "11DARdmkoK68UUIBQVVvkJ4gROgRe2qiA"
    }],
    "20260318": [{
      "title": "四旬期第四周星期三",
      "id": "1qFZFiqrQCquJ6OZDjcY-TaWAbdpyPNOA"
    }],
    "20260319": [{
      "title": "聖若瑟(聖母淨配)(中華主保)",
      "id": "1seaIm4v2rYPpq38pijlvXPefQx9kp4Gb"
    }],
    "20260320": [{
      "title": "四旬期第四周星期五",
      "id": "1td-mcYP8FbdoCRYKvCoG0CmmU3MDrcNV"
    }],
    "20260321": [{
      "title": "四旬期第四周星期六",
      "id": "1CwhSpdzTbsUTFQFKmb0w4b3gFiSao_sA"
    }],
    "20260322": [{
      "title": "四旬期第五主日",
      "id": "1jDi2mrf656uo5kBAkoMwcDVmRF6dKFCj"
    }],
    "20260323": [{
      "title": "四旬期第五周星期一",
      "id": "1u0D8ueqoU7jbbx5qioJCG4A5BGm9n-mF"
    }],
    "20260324": [{
      "title": "四旬期第五周星期二",
      "id": "12mrOrD1HrH7xJSEh0MTdduSDqdjceYP6"
    }],
    "20260325": [{
      "title": "預報救主降生(天使報喜)",
      "id": "1FKCDXyxqZTkO8TGd8ahRql18bArEaSWY"
    }],
    "20260326": [{
      "title": "四旬期第五周星期四",
      "id": "1fM2lhZTAqa-O43KyacD4gRhJDNdeGWng"
    }],
    "20260327": [{
      "title": "四旬期第五周星期五",
      "id": "1bYyMX2zbYxDqAoRqFaPHiFinvVV_XjcL"
    }],
    "20260328": [{
      "title": "四旬期第五周星期六",
      "id": "1qXvyBcHgHxxxddmwH_uWdjuDc7Gw09Z_"
    }],
    "20260329": [{
      "title": "聖枝主日",
      "id": "1Anb22hg5QRlUFlTo5LudOjKgSbzPH8Wu"
    }],
    "20260330": [{
      "title": "聖周星期一",
      "id": "1eT0OBAr-BYLq9ypd0sZ9e_-Ig3kXLINR"
    }],
    "20260331": [{
      "title": "聖周星期二",
      "id": "1GQOEAEK578oUECW7TslPUQ5Hv0JL1ukE"
    }],
    "20260401": [{
      "title": "聖周星期三",
      "id": "14lp-80bw0cN_miSpi0O2JMQbi0VHIr9f"
    }],
    "20260402": [{
      "title": "聖油彌撒",
      "id": "1L__kNsK8eUV1X9vbaCR-oGXShZ4FNKJG"
    }, {
      "title": "聖周四主的晚餐",
      "id": "159dEZuoo-KAnzoUL4pSjbAmcdomeFkPs"
    }],
    "20260403": [{
      "title": "聖周五救主受難紀念",
      "id": "10-ZjNM7FIdWAvlpG7iEp_LmLnPk7s-YA"
    }],
    "20260404": [{
      "title": "耶穌復活節守夜禮",
      "id": "1fNAywX6ioHMhfJRHn1yztVyqpW80riiD"
    }],
    "20260405": [{
      "title": "耶穌復活主日間彌撒",
      "id": "14bTyxNwhK1NUhGYOsUx4aBoDPvzEFnS8"
    }],
    "20260406": [{
      "title": "復活節八日慶期星期一",
      "id": "1CbNOnj6f0_ZkujT3-dH_ewGXyadCNB2g"
    }],
    "20260407": [{
      "title": "復活節八日慶期星期二",
      "id": "1hdSiKtA9Ieh1PBv3GHbwIocbD0QEmIfG"
    }],
    "20260408": [{
      "title": "復活節八日慶期星期三",
      "id": "1UgRs5WZVSYWAG8ogv48UmJ7Ag187LcYW"
    }],
    "20260409": [{
      "title": "復活節八日慶期星期四",
      "id": "1vTEhAqyAktxGzCkd9njzWtCDiwENJPPJ"
    }],
    "20260410": [{
      "title": "復活八日慶期星期五",
      "id": "1jh110MvBF9uGKeVNKqemtpI6yfD1Cgei"
    }],
    "20260411": [{
      "title": "復活八日慶期星期六",
      "id": "1iPEoAulP1Vh-svek1JAXFrclDDUzwA81"
    }],
    "20260412": [{
      "title": "復活期第二主日",
      "id": "1LlNw-wgTIFCDc3pVq0YYX_iYuuu1KNae"
    }],
    "20260413": [{
      "title": "復活期第二周星期一",
      "id": "16vqMQcn2hK3IkTUjR3q_b2HUZ3pMDfNE"
    }],
    "20260414": [{
      "title": "復活期第二周星期二",
      "id": "1yqFlYYq7eMoh0qzGCVXYZaTb7LOz1mcU"
    }],
    "20260415": [{
      "title": "復活期第二周星期三",
      "id": "1b_7HWLT-xAnpOgXB-cf9nq4u0xLH511L"
    }],
    "20260416": [{
      "title": "復活期第二周星期四",
      "id": "1khqKlrCjQTWrffb8uCpXpRvHFmrJ43_E"
    }],
    "20260417": [{
      "title": "復活期第二周星期五",
      "id": "1ylXMCN2ib7vLs926ieXgaqgkZJ-uSJaI"
    }],
    "20260418": [{
      "title": "復活期第二周星期六",
      "id": "1TW02wQcG3gMKwWjPIimUQHBiHNP3bJ9R"
    }],
    "20260419": [{
      "title": "復活期第三主日",
      "id": "1oEtMRFlIoh4KPpdDatBMn8FYA75eKgsn"
    }],
    "20260420": [{
      "title": "復活期第三周星期一",
      "id": "1bwj3wqb9mmLUqZlvLCmgO5qbvU4uF84e"
    }],
    "20260421": [{
      "title": "復活期第三周星期二",
      "id": "1n_eV7QF8-Znaw8uFhwo46uBoKc1euLAf"
    }],
    "20260422": [{
      "title": "復活期第三周星期三",
      "id": "1z6a1ruzAR3JcafNEAzSWg7XolwwBNw8a"
    }],
    "20260423": [{
      "title": "復活期第三周星期四",
      "id": "1fPxirim3yL9D849JiiCSRAj4dob9eZfD"
    }],
    "20260424": [{
      "title": "復活期第三周星期五",
      "id": "1BSkcxtVwL1YaJTSu_-z6css74Wn3uYKM"
    }],
    "20260425": [{
      "title": "聖瑪谷聖史慶日",
      "id": "17YJOd4X7RrbZ5lvgmlMusSWUK2BytgoJ"
    }],
    "20260426": [{
      "title": "復活期第四主日",
      "id": "14yjd0o-w8xDv0pFFxXNiORKlXIgmBx_k"
    }],
    "20260427": [{
      "title": "復活期第四週星期一",
      "id": "15aAJORVFfmtAr4V5vzFIfVSS-OpnmFT8"
    }],
    "20260428": [{
      "title": "復活期第四週星期二",
      "id": "1h_Soeqjw6OcI9et33loS5eD62cGrWdXR"
    }],
    "20260429": [{
      "title": "聖佳琳(加大利納)貞女聖師紀念日",
      "id": "1VzCnn2rokJlMAla6tdxQ7PSjPqS-Raz-"
    }],
    "20260430": [{
      "title": "復活期第四周星期四",
      "id": "1QcIabXrZtXWOOW8H5yWeG4R5sPQ3pLgU"
    }],
    "20260501": [{
      "title": "復活期第四周星期五",
      "id": "1koPxyvQSOZZF5hGxcAcPs_KFOW7DUM0s"
    }, {
      "title": "聖若瑟勞工",
      "id": "1R0l1yOJRXZFMhJTJIEx0q_X1X5BL18g0"
    }],
    "20260502": [{
      "title": "聖達修(亞大納削)主教聖師",
      "id": "1Tk1ZD5zW0OwOA1EmCTyL1h2kWsWiVyc7"
    }],
    "20260503": [{
      "title": "復活期第五主日",
      "id": "1PZnPwDechdtRcJsBq8sTptc_TSxT2ZCd"
    }],
    "20260504": [{
      "title": "復活期第五周星期一",
      "id": "1u4g9gOKASKVIpMwgVDSNFkFxOnsr0bTK"
    }],
    "20260505": [{
      "title": "復活期第五周星期二",
      "id": "1Rgo1Oc9uNR6tJMw4KtSK7jKpnoCls5yg"
    }],
    "20260506": [{
      "title": "復活期第五周星期三",
      "id": "1cpPVU0Hfih5qi7MJR1k9lvmSNgTYvHHp"
    }],
    "20260507": [{
      "title": "復活期第五周星期四",
      "id": "15ONMPvDf7Nc0u8yxlbifHMMO03dYpaPi"
    }],
    "20260508": [{
      "title": "復活期第五周星期五",
      "id": "1wqdBV1UNjWm1tj5uxLHBDLL6mjRSm5Pa"
    }],
    "20260509": [{
      "title": "中華聖母",
      "id": "1unrRrDzWoX_EYjonCq_oUJnAIB5I9HAS"
    }],
    "20260510": [{
      "title": "復活期第六主日",
      "id": "1X_AdcefvnbwW8t4UD3gari7NYrZe4mFN"
    }],
    "20260511": [{
      "title": "復活期第六周星期一",
      "id": "1Qb1ddAiqfTo1T2_eqpHbOlpSdD07UV13"
    }],
    "20260512": [{
      "title": "復活期第六周星期二",
      "id": "1ityTBfgqAaWssn0hbgiO4j6Gciy8ufCJ"
    }],
    "20260513": [{
      "title": "復活期第六周星期三",
      "id": "1Y20HBi4w7IOCwFVxGrJL2OSOqUMsOpdQ"
    }, {
      "title": "法蒂瑪聖母",
      "id": "19XX-mR74Dol0bCa_iBRA4chHbs0lFlEI"
    }],
    "20260514": [{
      "title": "聖瑪迪宗徒慶日",
      "id": "1ZViZh3VO_GvYkDHMYYB7G5QBjYMvBZs8"
    }],
    "20260515": [{
      "title": "復活期第六周星期五",
      "id": "1p4Zwr4dnDEGrRNFezt91k-YdRP7q7oBu"
    }],
    "20260516": [{
      "title": "復活期第六周星期六",
      "id": "1pELP-DE3SZ6vLUXvZ1S3RZ9jOJXrpUsU"
    }, {
      "title": "耶穌升天守夜彌撒",
      "id": "1a0uc0IM_lMSIpqW6fREY89JgbhSjxslC"
    }],
    "20260517": [{
      "title": "耶穌升天節",
      "id": "1f7t0MQTezkMVVY2QDVVSgo3jl8jrRlUg"
    }],
    "20260518": [{
      "title": "復活期第七周星期一",
      "id": "1YVhcNqPMHJCWcKW7rCnmSoBJ7mpFCS0M"
    }],
    "20260519": [{
      "title": "復活期第七周星期二",
      "id": "1I3FtovpkqciZL_A-EadIDgSyX41xmBuc"
    }],
    "20260520": [{
      "title": "復活期第七周星期三",
      "id": "1r5tT4VConesobjqhvnsVKkd58A5oFDVa"
    }],
    "20260521": [{
      "title": "復活期第七周星期四",
      "id": "11DnY62mAVHtTEvHvVnqhyLYtvHbblofh"
    }],
    "20260522": [{
      "title": "復活期第七周星期五",
      "id": "1XMGXuViZAzH6f1AkoJS2e_R6MI1xlQhc"
    }],
    "20260523": [{
      "title": "復活期第七周星期六",
      "id": "1s-P0hmZy5HbXGfZdABz4ETwJ9NeCn2gv"
    }, {
      "title": "五旬節守夜彌撒",
      "id": "1i5oAPBwrlLiYP4HqDwiEkqqqElUO7IyA"
    }],
    "20260524": [{
      "title": "五旬節主日",
      "id": "1muyEfhBP35xkt-TUWxg5tnLWTUUt6ucB"
    }],
    "20260525": [{
      "title": "榮福童貞瑪利亞教會之母",
      "id": "1wBehrgw7HBBPp0KOhw7xQZZoPzjsmGEB"
    }],
    "20260526": [{
      "title": "聖斐理乃立司鐸",
      "id": "1X7WSMdCzahM8aNDtEh2NEuGOZVMqrqlj"
    }],
    "20260527": [{
      "title": "常年期第八周星期三",
      "id": "1R31f9Om9kBjAX8QP2z555oBhD83zoZUc"
    }],
    "20260528": [{
      "title": "我們的主耶穌永恆的大司祭",
      "id": "1v3GL8rWtDAX80ameORleyaZbIQmiaXU5"
    }],
    "20260529": [{
      "title": "常年期第八周星期五",
      "id": "1RHrC4Tpt1Wvfokrcva9tZkRttt0i3Fjr"
    }],
    "20260530": [{
      "title": "常年期第八周星期六",
      "id": "18UEMTgjbTDE4w7HiQyoxRY_d3VoL0-3G"
    }],
    "20260531": [{
      "title": "天主聖三節",
      "id": "16_X66oSk5HgkfbgvrP1F-kUzCFa_ZAi6"
    }]
  }, {
    "20260601": [{
      "title": "聖猶定(猶思定)紀念日",
      "id": "1bQKJrcC6wJ8gAsgn2v_D-bUxjPAYE643"
    }],
    "20260602": [{
      "title": "常年期第九周星期二",
      "id": "1d2hsh1bhodTfHD0lDixDOG_XUWLjDCRb"
    }],
    "20260603": [{
      "title": (
        "聖嘉祿."
        + "盧安江殉道紀念日"
      ),
      "id": "1NAyeS8mOUwu6WCKmFc-Oilv4ZWOuH3Qv"
    }],
    "20260604": [{
      "title": "常年期第九周星期四",
      "id": "1isf-Sga08v30kZs9bfyjFa24EHSa52GQ"
    }],
    "20260605": [{
      "title": "聖博義主教殉道紀念日",
      "id": "1_bvE7ODfRPDtqgzPMybdZwt01I1enaoi"
    }],
    "20260606": [{
      "title": "常年期第九周星期六",
      "id": "13Riqm-Shq5th5WcdpVyz44nD8KJIjzhs"
    }],
    "20260607": [{
      "title": "基督聖體聖血節",
      "id": "182Cu7s5l4YmQ2y2gNAnX7tVyo7fkCB09"
    }],
    "20260608": [{
      "title": "常年期第十周星期一",
      "id": "1HwsaKmJnSObNI4mjHKhGc7iAe4LkZ_dG"
    }],
    "20260609": [{
      "title": "常年期第十周星期二",
      "id": "1qZNgTW6pB3-qAR_84GY4wNjoCbBff8tQ"
    }],
    "20260610": [{
      "title": "常年期第十周星期三",
      "id": "1WXoAVTemQXb5x0PV3YCUxKflAr2OL2vY"
    }],
    "20260611": [{
      "title": "聖納博(巴爾納伯)宗徒紀念日",
      "id": "1fg1pOlzPfKUPemgpQS-bFT9XCy8SbpPk"
    }],
    "20260612": [{
      "title": "耶穌聖心節",
      "id": "1Rh1d9a3xGGP-MUvPgyFBhWLsCRVj1gM2"
    }],
    "20260613": [{
      "title": "聖母無玷聖心紀念日",
      "id": "12tZBJq9HGnKZQbb7gaHcUUH0SCtmEw2b"
    }],
    "20260614": [{
      "title": "常年期第十一主日",
      "id": "1NIQii1gmEQnFPa4fYoN_2nRKdTjSFRRI"
    }],
    "20260615": [{
      "title": "常年期第十一周星期一",
      "id": "1KDXiFje1zxgJFQ27G-KgkMyu7BlM0gap"
    }],
    "20260616": [{
      "title": "常年期第十一周星期二",
      "id": "1h3WhH5Fr_lxA6zlg29vJjvSO05SAGJvZ"
    }],
    "20260617": [{
      "title": "常年期第十一周星期三",
      "id": "1rwkXlsCheR8vv9JHhkbduAWtAd9TFAWs"
    }],
    "20260618": [{
      "title": "常年期第十一周星期四",
      "id": "1pPRaNRlzqpzBNKcjz4xKS3eMVyoJ48AY"
    }],
    "20260619": [{
      "title": "常年期第十一周星期五",
      "id": "17-cLlwvRPfjfZPV-5LFYvt07XXUpytjn"
    }],
    "20260620": [{
      "title": "常年期第十一周星期六",
      "id": "1Ht2zzlzreb5xxA_N7XPlThfXVfDjX58C"
    }],
    "20260621": [{
      "title": "常年期第十二主日",
      "id": "1czrMPUvmpcdaDxJuN9EG7hiTDys7hbC6"
    }],
    "20260622": [{
      "title": "常年期第十二周星期一",
      "id": "1FjxM9MV0DmUjhjh9EF9XbDJTqiyZ077t"
    }],
    "20260623": [{
      "title": "常年期第十二周星期二",
      "id": "1MJyVUG8At9sh1_6nc17x2ZxU3Jl86NwP"
    }, {
      "title": "聖若翰洗者誕辰前夕守夜",
      "id": "13ldO22I7QVbJXUHKiNbmsOdCZPz0cCxU"
    }],
    "20260624": [{
      "title": "聖若翰洗者誕辰",
      "id": "1xOFpp-i_ev8PVCJCgQC29g0J6tXC_Nsy"
    }],
    "20260625": [{
      "title": "常年期第十二周星期四",
      "id": "1hLvVhFGejMCNXQZ1YkPWXmu1mGEAH7OS"
    }],
    "20260626": [{
      "title": "常年期第十二周星期五",
      "id": "1MPfMBM4tWTyVpfV-X78t7VS4Zpqa_9jQ"
    }],
    "20260627": [{
      "title": "常年期第十二周星期六",
      "id": "1lHC1BvpGJI8HE_VDHV31sTbwXTb1mA4K"
    }],
    "20260628": [{
      "title": "常年期第十三主日",
      "id": "16LNcSe1gjws59e9qVK9b4wk-aY4oulKB"
    }, {
      "title": "聖伯鐸及聖保祿宗徒前夕",
      "id": "1u4kKy9fkadn6ZVdmNP371-kNubO9gsLc"
    }],
    "20260629": [{
      "title": "聖伯鐸及聖保祿宗徒(節日)",
      "id": "1ZXK7wUoFIxiOVZ4KzV9F-WiXe9z4-mHH"
    }],
    "20260630": [{
      "title": "常年期第十三周星期二",
      "id": "1j3upOMApkvH3_fqcR_6xeaUNZ1-A1KJE"
    }],
    "20260701": [{
      "title": "常年期第十三周星期三",
      "id": "1nzfpCBOXlgRobaIj8uIYgix1JXjhrknF"
    }],
    "20260702": [{
      "title": "常年期第十三周星期四",
      "id": "1KZ6QGgYf0vAdDb6sRFCP5drRem6vDwBW"
    }],
    "20260703": [{
      "title": "聖多默宗徒",
      "id": "1GxyBMkFdKunSf0y1BeHQS6G2dY22Md0Y"
    }],
    "20260704": [{
      "title": "常年期第十三周星期六",
      "id": "1LhkxqJml1H_pjVXgetMmYT9ahSB8If4m"
    }],
    "20260705": [{
      "title": "常年期第十四周主日",
      "id": "1d4togcoS4Mwil1FF7yLNwIQdoHZg6TSq"
    }],
    "20260706": [{
      "title": "常年期第十四周星期一",
      "id": "1lsj8A2C8JUkskV6TEI5R5Os9DO01veea"
    }],
    "20260707": [{
      "title": "常年期第十四周星期二",
      "id": "1zWnk6WqJnVd8iNPDm7YI_1J5xEDrGSad"
    }],
    "20260708": [{
      "title": "常年期第十四周星期三",
      "id": "1_k-z_RYuu6ugNtkUuzxsAEbjQF_ZMDZ4"
    }],
    "20260709": [{
      "title": "中華殉道諸聖節",
      "id": "1saFfeyqa7ZUwh96GZ5q9V932K66YwbQk"
    }],
    "20260710": [{
      "title": "常年期第十四周星期五",
      "id": "1-lzt_7U9KN6O9z8KskBER25NYEsooufL"
    }],
    "20260711": [{
      "title": "聖本篤院長紀念日",
      "id": "1PC2KHOfMHflNYMYF35Fxo1m9nvBUEcnc"
    }],
    "20260712": [{
      "title": "常年期第十五主日",
      "id": "1PPNBW2CdHuToLIOnpPBucRxdrZbIpv7H"
    }],
    "20260713": [{
      "title": "常年期第十五周星期一",
      "id": "154n8r-CYK9QGoDjeNj0PHekXbCGURNnA"
    }],
    "20260714": [{
      "title": "常年期第十五周星期二",
      "id": "15jL0yYeWEJfImSkbpEmw7YMBSnwxOQ-S"
    }],
    "20260715": [{
      "title": "聖文德主教聖師紀念日",
      "id": "15iYxZN6VTsUNlbbHdkEaJabpJWqL0Xls"
    }],
    "20260716": [{
      "title": "常年期第十五周星期四",
      "id": "1oH5dCuk8a1TV5KqSXpLninCevmUacY7c"
    }, {
      "title": "加美樂山(加爾默羅山)聖母自由紀念",
      "id": "1dUB3SKetkHA8eNjrgTc2MuA3tLeQ9O8B"
    }],
    "20260717": [{
      "title": "常年期第十五周星期五",
      "id": "1wzJIis8cM-HD-7ecxRNIWt31fB4loS_3"
    }],
    "20260718": [{
      "title": "常年期第十五周星期六",
      "id": "1masBYCCzbhTO0pFxOuGOMBbc1AuY9PBd"
    }],
    "20260719": [{
      "title": "常年期第十六主日",
      "id": "1TvTK5jxDAa1wLLOlNgFe81GIPvfru7xw"
    }],
    "20260720": [{
      "title": "常年期第十六週星期一",
      "id": "1RrWc81LTjbxzzFA26DctXed2YVcCRHTg"
    }],
    "20260721": [{
      "title": "常年期第十六周星期二",
      "id": "13A9VyPCwL-nycxAnZ-_7623ybCSk6stu"
    }],
    "20260722": [{
      "title": (
        "聖瑪麗."
        + "德蓮慶日"
      ),
      "id": "1UgsfARCHQgytT0uhvK6MmSwk8ysuoCz2"
    }],
    "20260723": [{
      "title": "常年期第十六周星期四",
      "id": "1Fe6mVCrEg-GqYNZLpYq0ZQiNxpV0qfu4"
    }],
    "20260724": [{
      "title": "常年期第十六周星期五",
      "id": "1Ddx0hf4jjoDyNsKXG1hyIFjlxSmFp3P-"
    }],
    "20260725": [{
      "title": "聖雅格宗徒慶日",
      "id": "1ruTaZnlHXfwYjt42hDWPy1ShSRxW7J0x"
    }],
    "20260726": [{
      "title": "常年期第十七主日",
      "id": "1PPLpoM_dXqMuT9212qLeCycBN2C_zkhf"
    }],
    "20260727": [{
      "title": "常年期第十七周星期一",
      "id": "1WHuwgeJctY2Lh0knzcB9rbncZURgCAO5"
    }],
    "20260728": [{
      "title": "常年期第十七周星期二",
      "id": "15AJ-eQOvECwb5xIxtMNhWGrWtLm8NgzK"
    }],
    "20260729": [{
      "title": "聖曼德、聖瑪麗及聖拉匝祿紀念日",
      "id": "1p2oRiQ8d6-e8-GK4vDm7lIil9WBcC48A"
    }],
    "20260730": [{
      "title": "常年期第十七周星期四",
      "id": "179mJaRF_mfMRbFXnYFlbZLyKVpvZFUXl"
    }],
    "20260731": [{
      "title": (
        "聖納爵."
        + "羅耀拉司鐸"
      ),
      "id": "1MT-pVjzZq4j0rVX0LVuK_n6RhN6JzxPD"
    }],
    "20260801": [{
      "title": "聖雅風主教聖師紀念日",
      "id": "19Ziq8TtDvy3Zi9EwwFL6tbIs2DqUPW2C"
    }],
    "20260802": [{
      "title": "常年期第十八主日",
      "id": "1XHqUhmoO_eUaViMGJMif3Y9RpJDaVyIy"
    }],
    "20260803": [{
      "title": "常年期第十八周星期一",
      "id": "1gLPaXoluhZcoUaaFWo-QUEc58OR8fQ9b"
    }],
    "20260804": [{
      "title": (
        "聖若翰."
        + "衛雅司鐸紀念日"
      ),
      "id": "1RVVdm0lV0CzV5xxEIqympOLbZq-9_lUy"
    }],
    "20260805": [{
      "title": "常年期第十八周星期三",
      "id": "18yoEoZ39BL0vBrcmc_xIx-A9T3cZfvUF"
    }, {
      "title": "聖母大殿奉獻日",
      "id": "1taZ7lbRs-kcSQuc5yvy7slcaIL1zy11-"
    }],
    "20260806": [{
      "title": "耶穌顯聖容",
      "id": "1i4lp-Vb5L487YmXm_wdUK5D6n14NZLlb"
    }],
    "20260807": [{
      "title": "常年期第十八周星期五",
      "id": "1Dr1tr9t7ECU1ibivnpp8jIAsdYL1DGR_"
    }],
    "20260808": [{
      "title": "聖道明司鐸紀念日",
      "id": "1o9Bgif6Pt_uf9NOUvZ8Orc2RH_DcI7is"
    }],
    "20260809": [{
      "title": "常年期第十九主日",
      "id": "1ae-KzqgRaT1SsUwJgB2HQ4yei_hGdaFe"
    }],
    "20260810": [{
      "title": "聖樂倫(老愣佐)執事殉道慶日",
      "id": "1XNjUih0voYA9yXWtUSDUVs_Q7hsd1CnA"
    }],
    "20260811": [{
      "title": "聖佳蘭貞女紀念日",
      "id": "1Apz7uiyYNa3Um8Ii4R2cseJx_KaLo1BJ"
    }],
    "20260812": [{
      "title": "常年期第十九周星期三",
      "id": "1Za1W7n1cfaemK-PBRPn9KplFQut2xrv-"
    }],
    "20260813": [{
      "title": "常年期第十九周星期四",
      "id": "1rBeh3-wy1L_7Fp9CGSq20c0n-FHUdIDI"
    }],
    "20260814": [{
      "title": "聖國柏司鐸殉道紀念日",
      "id": "17BI8TQcnuukKBiUhVQQjWmrkz0QaUNHo"
    }],
    "20260815": [{
      "title": "聖母蒙召升天前夕",
      "id": "1KzK6azc5VKCzTkXjLJ0qwpWyuzz5mLKy"
    }, {
      "title": "聖母蒙召升天節日",
      "id": "1jPDawh3RdOnra1PDlh_HNOw72m2Qo_bW"
    }],
    "20260816": [{
      "title": "常年期第二十主日",
      "id": "18qIY9-QOgSJU0PVvmOGJBywGgmBUFhnp"
    }],
    "20260817": [{
      "title": "常年期第二十周星期一",
      "id": "1wcCgi6preO8H8rbE5sMGCwrgFUUmUsnj"
    }],
    "20260818": [{
      "title": "常年期第二十周星期二",
      "id": "1z-34kLGYKJUU9IaZpYp81TLiLWCF_uDU"
    }],
    "20260819": [{
      "title": "常年期第二十周星期三",
      "id": "19OqUpyH2a-xy4jJal-BOPf1vCJiZgRaK"
    }],
    "20260820": [{
      "title": "聖納德院長聖師紀念日",
      "id": "1p2jAlNHS4sYmuHoOscmblhbdzAPo_MSr"
    }],
    "20260821": [{
      "title": "聖碧岳十世教宗紀念日",
      "id": "1j0ftn9e-_49hHGZQf2aDaz2QfwTjoai0"
    }],
    "20260822": [{
      "title": "聖母元后紀念日",
      "id": "1ceIjD-Xvb-du-8k476gn2YifnhuR_QGu"
    }],
    "20260823": [{
      "title": "常年期第廿一主日",
      "id": "1L30yq3OHdWb63N78pKfT99L5JZiXJFuK"
    }],
    "20260824": [{
      "title": "聖祿茂宗徒慶日",
      "id": "1EpZv3ym3UBnxO9Z9xc7LgdIi7AZSAXrK"
    }],
    "20260825": [{
      "title": "常年期第廿一周星期二",
      "id": "1vmwKLUo3rfjKZ02WlIdWf4cFqXOcv4Rk"
    }],
    "20260826": [{
      "title": "常年期第廿一周星期三",
      "id": "1AFNZnZOCdEWFZTmtR7IdItc7R1DLmuAl"
    }],
    "20260827": [{
      "title": "聖曼妮紀念日",
      "id": "1eetjGea-JKFAa1n5iA_2-6PnuN1xH-Pk"
    }],
    "20260828": [{
      "title": "聖思定主教聖師紀念日",
      "id": "18alF9uNLPhstzQYSdkK8-AgRMDJbdme4"
    }],
    "20260829": [{
      "title": "聖若翰洗者蒙難紀念日",
      "id": "1zI2sgv4ZNUyCPGYr-QA99tjayhBbgju2"
    }],
    "20260830": [{
      "title": "常年期第廿二主日",
      "id": "1IhjhEYfnCdXxBdnIgevHjV9eGQUfLeBF"
    }],
    "20260831": [{
      "title": "常年期第廿二周星期一",
      "id": "1GrIFrt4RHTQ4UrOP7aHFcdQy-9ESe8-d"
    }]
  }, {
    "20260901": [{
      "title": "常年期第廿二周星期二",
      "id": "1B0kvA05CRzzuR1qmsKeEex7DMeXB9dld"
    }],
    "20260902": [{
      "title": "常年期第廿二周星期三",
      "id": "1IpaD5mbDGJrc1uItExgma55AaR7YE0Aj"
    }],
    "20260903": [{
      "title": "大聖國瑞(額我略一世)教宗聖師",
      "id": "1fLbK8J0MNLotoRL_DiE3LEa92g77yV9h"
    }],
    "20260904": [{
      "title": "常年期第廿二周星期五",
      "id": "1on2dOwfDeQK5LgEdgZAf1wNHqSbPOWZk"
    }],
    "20260905": [{
      "title": "常年期第廿二周星期六",
      "id": "1W0xwW3m7SD7IvmTIK1onX6MEekjVxVoP"
    }, {
      "title": (
        "聖德蘭."
        + "加爾各答自由紀念日"
      ),
      "id": "1lFem59M-n75KBh1AKgf62dfDaPvQMK7M"
    }],
    "20260906": [{
      "title": "常年期第廿三主日",
      "id": "1oMKXjInBg-KU_2bWTCs8R8v-fh9B61AY"
    }, {
      "title": "世界受造界祈禱日:照料受造世界彌撒",
      "id": "19ER6j3pZF3r9FyFeoX69A9v6CvLNgMd6"
    }, {
      "title": "Mass for the Care of Creation (English version)",
      "id": "1ph0z0RpD-zHcU_kiT2qeleIgRlSGlQjx"
    }],
    "20260907": [{
      "title": "常年期第廿三週星期一",
      "id": "19oUvY4jSqtvQ3F2Cse5mYJ8JGt9-73Vm"
    }],
    "20260908": [{
      "title": "聖母誕辰",
      "id": "1iu11OrJRdOimwK_fTlhQJ1PF4D-EZkBx"
    }],
    "20260909": [{
      "title": "常年期第廿三周星期三",
      "id": "1j50hwj7cjF0Sz3pPBLKryfUJtFhQI_Sf"
    }],
    "20260910": [{
      "title": "常年期第廿三周星期四",
      "id": "1LA02XPL8L3bLZDfsuQlgyulJJGlHQWyN"
    }],
    "20260911": [{
      "title": "常年期第廿三周星期五",
      "id": "1n2ENmOY9wXUXb2cgLVt3KPLwclZC80nV"
    }],
    "20260912": [{
      "title": "常年期第廿三周星期六",
      "id": "1ph3YYGea9Ky2X_hlXQZghAxrHEl-RZq7"
    }, {
      "title": "聖母瑪利亞聖名",
      "id": "1Ba65Hz5UlUyYXgMvU6D-cqqBqeUpRqtI"
    }],
    "20260913": [{
      "title": "常年期第廿四主日",
      "id": "1tufpTofrl0UVnOBe9L52r8AAujrD7TOV"
    }],
    "20260914": [{
      "title": "光榮十字聖架",
      "id": "1V28MHE5ZWYjEhmkPUSKl3mS1e4rDZLqU"
    }],
    "20260915": [{
      "title": "痛苦聖母",
      "id": "1DqmMWmfyOpXj42A6oKvnPIdBxMSmLDLU"
    }],
    "20260916": [{
      "title": "聖高略教宗及聖啟廉主教殉道",
      "id": "1OgPgvvGa6mM9D9PbuKmEQUnhgT8fkmI4"
    }],
    "20260917": [{
      "title": "常年期第廿四周星期四",
      "id": "1U52e5EB_2W_SxI4WoyKeW3b0GUvSNsrF"
    }],
    "20260918": [{
      "title": "常年期第廿四周星期五",
      "id": "1SA98T9EaVIsqY1OV4ZVGkzW8eRZzvbMC"
    }],
    "20260919": [{
      "title": "常年期第廿四周星期六",
      "id": "1EpRbRgCIdweT-nMiIfH1iuunzacV_l7x"
    }],
    "20260920": [{
      "title": "常年期第廿五主日",
      "id": "1Nm0u5KwRG_T71KQhMHHGmtd3LeiVXioG"
    }],
    "20260921": [{
      "title": "聖瑪竇宗徒聖史",
      "id": "1wyHTZd4tLyJXol7tXrgA9m1ovAg87hg1"
    }],
    "20260922": [{
      "title": "常年期第廿五周星期二",
      "id": "11jW4JzrvuutRAyES5SsfDYi5l8e8qvMg"
    }],
    "20260923": [{
      "title": "聖碧岳‧庇特來(畢奧)司鐸",
      "id": "1DKCcUO8ojDyMcEWpxsNvjdTacaVVyQtX"
    }],
    "20260924": [{
      "title": "常年期第廿五周星期四",
      "id": "1okaLAG8g8kTF4KH5Go5wlEXi1GNkyoUW"
    }],
    "20260925": [{
      "title": "常年期第廿五周星期五",
      "id": "1SA98T9EaVIsqY1OV4ZVGkzW8eRZzvbMC"
    }],
    "20260926": [{
      "title": "常年期第廿五周星期六",
      "id": "1c_qJvB3OzGK_p8SSKZouLvm2Ggjj4Thr"
    }],
    "20260927": [{
      "title": "常年期第廿六主日",
      "id": "1nIJFywtUMGNzhZ8yOV3h6sDDn9Fh9dud"
    }],
    "20260928": [{
      "title": "常年期第廿六周星期一",
      "id": "10fwSUBJ_i3XZ8QMAvTqYCczZ71nL2Jx8"
    }],
    "20260929": [{
      "title": "總領天使",
      "id": "1rVgEYV7bbxWAwzukMkVyqCgNbr9heZwW"
    }],
    "20260930": [{
      "title": "聖業樂(熱羅尼莫)司鐸聖師",
      "id": "1cW83BpKVG5VT_vxbe5GWFk1XqM34xexY"
    }],
    "20261001": [{
      "title": "聖小德蘭貞女聖師",
      "id": "1urALLB2kUdjdVoSqOUKol4QwFaTyqhva"
    }],
    "20261002": [{
      "title": "護守天使",
      "id": "1kIHXmz0OHUF0ZdR9SmMyC5OJ8ygHKkfv"
    }],
    "20261003": [{
      "title": "常年期第廿六周星期六",
      "id": "1SUP_nNUJrf8eTSeys3s0SktuAY_a46zJ"
    }],
    "20261004": [{
      "title": "常年期第廿七主日",
      "id": "16QLGPX5jOc8WeDvGHWzdx_HEQXROQdyI"
    }],
    "20261005": [{
      "title": "常年期第廿七周星期一",
      "id": "15QgmqWzXVFMTI44SpFkqvhPfFlw7kv-d"
    }],
    "20261006": [{
      "title": "常年期第廿七周星期二",
      "id": "1K-JhNK_-NiD0AeV9_DiVt__RGaOnamnF"
    }],
    "20261007": [{
      "title": "玫瑰聖母",
      "id": "1Rva3_53BrxohCM6PY13DRtWkKYe0p7VI"
    }],
    "20261008": [{
      "title": "常年期第廿七周星期四",
      "id": "1aQ17YpwLJjBWY-KdyeMMV88Wyo-v8jhP"
    }],
    "20261009": [{
      "title": "常年期第廿七周星期五",
      "id": "1OjWdyCztZeAGBgW68sto6ElAmuSiOIyB"
    }],
    "20261010": [{
      "title": "常年期第廿七周星期六",
      "id": "12mM-TSvLcqXI_ZywXZ8Fmz5D7dmMUsZd"
    }],
    "20261011": [{
      "title": "常年期第廿八主日",
      "id": "1ayM7LZZHQoVFcso6iSSrL9pMeMD3rS1m"
    }],
    "20261012": [{
      "title": "常年期第廿八週星期一",
      "id": "1GrlhQzIPK52T7iDfED07VVuDEGm6lUaJ"
    }],
    "20261013": [{
      "title": "常年期第廿八周星期二",
      "id": "1-KcWJjaoZ2iAHbrpzjM7Cq8gEnXqO6Vo"
    }],
    "20261014": [{
      "title": "常年期第廿八周星期三",
      "id": "1r7spsy0OTAwARhcKdbv52UJ5DlkSs7cK"
    }],
    "20261015": [{
      "title": "聖大德蘭紀念日",
      "id": "1F3hVE0GBTG34C2KYR4w7InQWxWqgYLcD"
    }],
    "20261016": [{
      "title": "常年期第廿八周星期五",
      "id": "1ZiFNzpjizzG6WYxV_BXkqXUdrkNTlmxW"
    }],
    "20261017": [{
      "title": (
        "聖納爵."
        + "安底約主教殉道"
      ),
      "id": "12hvz0sV7uk80xRziPeHN7bH_EwXQkic1"
    }],
    "20261018": [{
      "title": "常年期第廿九主日",
      "id": "1VxphbM7P8rvraOm-Jiv7IzgNvloHWcbw"
    }, {
      "title": "傳教節",
      "id": "1xotUDq6QJRv6odw-B7fRPmOjYcOFVefm"
    }],
    "20261019": [{
      "title": "常年期第廿九周星期一",
      "id": "1nCul8lDEJ0VRJR0WeNb-nUfbXoxnHoLe"
    }],
    "20261020": [{
      "title": "常年期第廿九周星期二",
      "id": "1B1HtjiLNC9doEmLiZrkdzCAJUxspNpjs"
    }],
    "20261021": [{
      "title": "常年期第廿九周星期三",
      "id": "1TF9NvaABa8wPJg4x3PHICeiMsQ1E4dd-"
    }],
    "20261022": [{
      "title": "常年期第廿九周星期四",
      "id": "18SkJ3ba5F6K-kjDyTMHiJh-7_mZAxomX"
    }],
    "20261023": [{
      "title": "常年期第廿九周星期五",
      "id": "19AoHVWN9dNRQ47k_HOL2W5hqqA1Mq_r-"
    }],
    "20261024": [{
      "title": "常年期第廿九周星期六",
      "id": "1yzsqYOR7Jtsz5RQGguG_vYNuzDmWbFd5"
    }],
    "20261025": [{
      "title": "常年期第三十周主日",
      "id": "1FGd9v0AhIVZEG4vTPqU96W-JBZiDRJGW"
    }],
    "20261026": [{
      "title": "常年期第三十周星期一",
      "id": "1MPjhiwK3JTAsU8eFP2BJJcjRfR5lTtiJ"
    }],
    "20261027": [{
      "title": "常年期第三十周星期二",
      "id": "19lUYvtNqaIg4j5zG8C0_LshnRGqJLjx7"
    }],
    "20261028": [{
      "title": "聖西滿及聖達德宗徒慶日",
      "id": "1zI65Pfx1Wiq0k7lKGInnFiA5b7mvS31R"
    }],
    "20261029": [{
      "title": "常年期第三十周星期四",
      "id": "1-6DJu6PD1yCw-ahA3rv4u5F4Y8DibYJJ"
    }],
    "20261030": [{
      "title": "常年期第三十周星期五",
      "id": "17aQXQFcz5AKtP6B5TtNmrp70TcNCQtT6"
    }],
    "20261031": [{
      "title": "常年期第三十周星期六",
      "id": "18Ulz0NvBanBaDiP3cZ6oSJ2Bw_pX_5dr"
    }],
    "20261101": [{
      "title": "諸聖節",
      "id": "1EjEZDEYNcVko2US27FIzqVqLcjnaJwVd"
    }],
    "20261102": [{
      "title": "常年期第卅一主日追思已亡第一式",
      "id": "19JkXOqdlmm2SLXXNMj2Fmx00HnmnbrP3"
    }, {
      "title": "第三式",
      "id": "1MFeLPypePsyWzoVKKteekj5ryFQjTLAL"
    }],
    "20261104": [{
      "title": "聖嘉祿‧鮑榮茂主教",
      "id": "1DGPEoQAiSA4EGVtH4r7VngFWTtsF5v4W"
    }],
    "20261109": [{
      "title": "常年期第卅二主日拉特朗聖殿奉獻日",
      "id": "1boYohi_skJMfugynAWugWAicHwIwFLiO"
    }],
    "20261110": [{
      "title": "聖良一世教宗聖師",
      "id": "1EufoUTKKCu0EHr0tkiPsIMEgN3YwMYge"
    }],
    "20261111": [{
      "title": "聖瑪定‧都爾(瑪爾定)主教",
      "id": "1LczX8oPcJP-X7kkAp13qgbI8aT5zgkk9"
    }],
    "20261112": [{
      "title": "聖樂山(若撒法)主教殉道",
      "id": "11dbOdiCFvHbkwwhm6D4pAYrc1TpsYocs"
    }],
    "20261117": [{
      "title": "聖麗莎‧匈牙利聖婦會士",
      "id": "1YI_tYa6Qr-OTPw16QzEAE9RWurCdv1sO"
    }],
    "20261118": [{
      "title": "聖伯鐸及聖保祿大殿奉獻日",
      "id": "14ms9a4CMVvy-8UwyvDkyIwCckQ9NC8LY"
    }],
    "20261121": [{
      "title": "聖母奉獻日",
      "id": "1UJYw_lxC1fqZSXu4oLIZwioxu23J_Hdo"
    }],
    "20261122": [{
      "title": "聖采琪(則濟利亞)貞女殉道",
      "id": "1nrT9IhdvRwbtUdlvbGfwW5Lm53N4THf8"
    }],
    "20261124": [{
      "title": "聖永樂(安德)司鐸及同伴殉道",
      "id": "1Bzvj3ax28QVzmmGIBxELGqA5gsGdTzZ5"
    }]
  }));

  // Full text of Eucharistic Prayers I-IV, extracted from the official CRBC
  // appendix.  It is converted to structured lines below without rewriting it.
  const eucharisticPrayerTexts = Object.freeze({
    "1": ((((
      "感恩經第一式\n"
      + "主祭伸手念:\n"
      + "主祭: 至仁慈的聖父，我們仰賴祢的聖子、我們的主耶穌基督， (合掌)\n"
      + "懇求祢悅納 (在祭餅和聖爵上劃十字) 並降福十 這些聖潔無玷的犧\n"
      + "牲; (伸手) 我們將這些禮品呈獻給祢，首先是為祢的聖而公教\n"
      + "會:求祢在全球各地賜她平安與團結，保護她、治理她;同時，也\n"
      + "為祢的僕人我們的教宗、我們的主教與所有主教，以及所有崇奉真\n"
      + "道，忠於大公和宗徒信仰的人們。\n"
      + "紀念生者\n"
      + "主祭: 上主，求祢垂念祢的僕婢(某某)(合掌默禱片刻，伸手)和所有參禮\n"
      + "的人，他們的信德和虔誠，是祢所深知的。"
      + "我們為他們，或他們為\n"
      + "自己和親友，將這讚頌之祭奉獻給祢以獲得他們自身的得救，和所\n"
      + "希望的身心安全;他們並向永生真實的天主――祢，呈獻自己的心\n"
      + "願。\n"
      + "紀念諸聖\n"
      + "(聖誕週、主顯節、復活節、耶穌升天節及五旬主日，另有經文，見下列節日專用。)\n"
    )
     + (
      "主祭: 我們聯合整個教會，首先紀念我們的主耶穌基督天主之母――終身\n"
      + "童貞榮福瑪利亞，※並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉\n"
      + "道者:伯鐸和保祿、安德、(雅格、若望、多默、雅格、斐理、祿\n"
      + "茂、瑪竇、西滿和達德:理諾、克來、克勉、思德、高略、啟廉、\n"
      + "樂倫、利叟、若望和保祿、高邁和達勉)，以及所有聖人;求祢看\n"
      + "他們的功勞和祈禱，在各種境遇中，護祐我們。("
      + "以上所求，是靠\n"
      + "我們的主基督。"
      + "阿們。)\n"
      + "節日專用\n"
      + "聖誕節及八日內:\n"
      + "主祭: 我們聯合整個教會，共同慶祝這至聖之(夜)日，因為無玷童貞榮\n"
      + "福瑪利亞，給世界產生了救主;我們首先紀念我們的主耶穌基督天\n"
      + "主之母――終身童貞榮福瑪利亞，\n"
      + "(接上一段※)\n"
      + "主顯節:\n"
      + "主祭: 我們聯合整個教會，共同慶祝這至聖之日，因為與祢永遠共享尊榮\n"
    ))
     + ((
      "的、祢的唯一聖子，以真實的肉體現身人間，我們首先紀念我們的\n"
      + "主耶穌基督天主之母――終身童貞榮福瑪利亞，※\n"
      + "由復活前夕至復活第二主日:\n"
      + "主祭: 我們聯合整個教會，慶祝我們的主耶穌基督、肉身復活的至聖之\n"
      + "(夜)日;我們首先紀念我們的主耶穌基督天主之母――終身童貞\n"
      + "榮福瑪利亞，※\n"
      + "耶穌升天節:\n"
      + "主祭: 我們聯合整個教會，慶祝這至聖之日，因為我們的主― ―祢的唯一\n"
      + "聖子，使祂的天主性結合了我們軟弱的人性，而把它提升到祢光榮\n"
      + "的右邊;我們首先紀念我們的主耶穌基督天主之母――終身童貞榮\n"
      + "福瑪利亞，※\n"
      + "五旬主日(聖神降臨)\n"
      + "主祭: 我們聯合整個教會，慶祝這五旬節至聖之日，因為聖神藉著無數的\n"
      + "火舌顯現給宗徒們;我們首先紀念我們的主耶穌基督天主之母――\n"
      + "終身童貞榮福瑪利亞，※\n"
      + "主祭伸手念:(復活前夕至復活第二主日另有專用，見下一段)\n"
      + "主祭: 上主，我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，使我\n"
    )
     + (
      "們一生平安度日，脫免永罰，並得列入祢簡選的人群中。\n"
      + "(合掌)(以上所求，是靠我們的主基督。"
      + "阿們。)\n"
      + "由復活前夕至復活第二主日:\n"
      + "主祭: 上主，我們懇求祢，悅納祢的僕人和祢全家所奉獻的這些禮品，我\n"
      + "們特別為所有從水和聖神再生的人們奉獻，他們全部罪過已獲得赦\n"
      + "免。"
      + "求祢使我們一生平安度日，脫免永罰，並得列入祢簡選的人群\n"
      + "中。\n"
      + "(合掌)(以上所求，是靠我們的主基督。"
      + "阿們。)\n"
      + "主祭覆手於祭品上念:\n"
      + "主祭: 天主，我們懇求祢，聖化並接受這些禮品，使成為祢歆饗的完美祭\n"
      + "獻:就是祢鍾愛之子――我們的主耶穌基督的聖體聖血。\n"
      + "(合掌)\n"
      + "成聖體(清晰朗誦下列經文)\n"
      + "主祭: 祂在受難的前夕， (雙手拿祭餅，略舉起) 把麵餅拿在祂神聖而可敬\n"
      + "的手中， (舉目向上) 舉目向天，仰望祢――祂的全能天主聖父，\n"
    )))
     + (((
      "感謝讚頌祢，把麵餅分開，交給祂的門徒說:(稍微俯身)\n"
      + "你們大家拿去吃:\n"
      + "這就是我的身體，\n"
      + "將為你們而犧牲。\n"
      + "(雙手舉起聖體，置於聖盤內，請安)\n"
      + "成聖血\n"
      + "主祭: 晚餐後，(雙手拿聖爵，略舉起) 祂同樣把這珍貴的杯，拿在祂神聖\n"
      + "而可敬的手中，又感謝讚頌祢，交給祂的門徒說:(稍微俯身)\n"
      + "你們大家拿去喝:\n"
      + "這一杯就是我的血，\n"
      + "新而永久的盟約之血，\n"
      + "將為你們和眾人傾流，\n"
      + "以赦免罪惡。\n"
      + "你們要這樣做、來紀念我。\n"
      + "(雙手舉起聖爵，置於聖體布上，請安)\n"
      + "祝聖後的歡呼(起立)\n"
      + "主祭:信德的奧蹟:\n"
    )
     + (
      "第一式\n"
      + "信友: 基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的\n"
      + "來臨。\n"
      + "第二式\n"
      + "信友: 基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮\n"
      + "的來臨。\n"
      + "第三式\n"
      + "信友: 救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我\n"
      + "們。\n"
      + "主祭伸手念:\n"
      + "主祭: 上主，因此我們作祢僕人的，和祢的全體神聖子民，紀念祢的聖\n"
      + "子、我主基督神聖的苦難，和祂從死者中的復活，以及祂光榮的升\n"
      + "天;我們從祢所賜的恩物中，把這純潔、神聖、無玷的犧牲，永恆\n"
      + "生命之糧，和救恩之杯，奉獻於祢台前。\n"
      + "呼求接受祭獻:\n"
      + "主祭: 求祢慈祥的垂視這些祭品，並欣然予以接受，就如祢曾接受了祢的\n"
      + "義僕亞伯爾的祭品、我們的信仰之父亞巴郎的祭獻，和祢的大司祭\n"
    ))
     + ((
      "默基瑟德所奉獻給祢的、聖潔的祭品，無玷的犧牲。\n"
      + "主祭俯身合掌:\n"
      + "主祭: 全能的天主，我們墾切求祢命祢的聖天使，將這祭品呈獻到祢至高\n"
      + "的祭台上，在祢神聖的尊威台前，使我們凡參與這祭獻的，領受了\n"
      + "祢聖子的聖體聖血之後，\n"
      + "(直立，劃十字聖號) 得以充滿一切天恩和\n"
      + "聖寵。("
      + "合掌)(以上所求是靠我們的主基督。"
      + "阿們。)\n"
      + "紀念亡者(伸手念:)\n"
      + "主祭: 上主，求祢也垂念我們的祖先和祢的僕婢 (某某)，他們保持著信\n"
      + "德，先我們而去，如今正在安眠休息。 "
      + "(合掌為求主垂念的人默禱片\n"
      + "刻，然後，伸手)上主，我們求祢賞賜他們及所有安息於基督懷中的\n"
      + "人，進入永福、光明和安寧的天鄉。 "
      + "(合掌)(以上所求是靠我們\n"
      + "的主基督。"
    )
     + (
      "阿們。)\n"
      + "主祭右手搥胸:\n"
      + "主祭: 至於祢的僕役、我們罪人， (伸手)依恃祢無限的仁慈，求祢惠賜\n"
      + "我們加入祢的聖宗徒及殉道者的團體:就是若翰、德範、瑪迪、納\n"
      + "博、( 納爵、力山、才林、伯鐸、芬莉、蓓蓓、佳德、璐琪、雅\n"
      + "妮、采琪、德霞)以及祢的諸聖團體;求祢不要看我們的功過，但\n"
      + "按祢的寬仁好施，恩准我們加入諸聖的行列。\n"
      + "(合掌)以上所求，\n"
      + "是靠我們的主基督。\n"
      + "然後繼續:\n"
      + "主祭: 上主，祢藉著祂，不停的創造、聖化、滋生、降福這一切美好之\n"
      + "物，而賜給我們。\n"
      + "聖三頌\n"
      + "主祭一手持聖爵，一手將置有聖體的聖盤一同舉起:\n"
      + "主祭: 全能的天主聖父，一切崇敬和榮耀、藉著基督，偕同基督，在基督\n"
      + "內，並聯合聖神，都歸於祢，直到永遠。\n"
      + "全體:阿們。\n"
      + "-下接領聖體禮。"
    )))),
    "2": (((
      "感恩經第二式\n"
      + "主祭伸手念:\n"
      + "主祭: 上主，祢實在是神聖的，祢是一切聖德的根源。"
      + "※因此我們懇求祢\n"
      + "派遣聖神，聖化這些禮品， (合掌，對祭餅及聖爵劃十字) 使成為我\n"
      + "們的主耶穌基督的聖體 ✠ 聖血。\n"
      + "特殊禮儀日，可加念經文如下:\n"
      + "主日\n"
      + "因此我們來到祢台前，與普世教會共同慶祝本週的第一天――基督從死者\n"
      + "中復活的日子，祢已高舉祂，使祂坐在祢的右邊。"
      + "我們靠祂的名懇求祢，\n"
      + "(接上一段※)\n"
      + "聖誕節至新年\n"
      + "因此我們來到祢台前，與普世教會共同慶祝這至聖之(夜)日:因為無玷\n"
      + "童貞瑪利亞今(夜)天給世界帶來了救主。"
      + "我們靠祂的名懇求祢，※\n"
      + "主顯節\n"
      + "因此我們來到祢台前，與普世教會共同慶祝這至聖之日:與祢同享永遠光\n"
      + "榮的祢的唯一聖子、今天顯示出祂人性與天主性的光輝:我們靠祂的名懇\n"
      + "求祢，※\n"
      + "復活節及八日慶期\n"
    )
     + (
      "因此我們來到祢台前，與普世教會共同慶祝我主耶穌基督復活的(至聖之\n"
      + "夜)偉大的節日。"
      + "祢已高舉祂，使祂坐在祢的右邊。"
      + "我們靠祂的名懇求\n"
      + "祢，※\n"
      + "耶穌升天節\n"
      + "因此我們來到祢台前，與普世教會共同慶祝我主耶穌基督，祢的聖子光榮\n"
      + "升天的慶節，祂同時也將我們軟弱的人性、同祂那與天主性相結合的人\n"
      + "性、提升到祢的右邊。"
      + "我們靠祂的名懇求祢，※\n"
      + "五旬主日(聖神降臨)\n"
      + "因此我們來到祢台前，與普世教會共同慶祝這偉大的五旬節日:因為祢的\n"
      + "聖子所預許的聖神、今天以火舌的形像降臨到門徒們身上。"
      + "我們現在懇求\n"
      + "祢，※\n"
      + "成聖體\n"
      + "主祭: 祂甘願捨身受難時， (雙手拿祭餅，略舉起) 拿起麵餅，感謝了，分\n"
      + "開，交給祂的門徒說:(稍微俯身)\n"
      + "你們大家拿去吃:\n"
      + "這就是我的身體，\n"
      + "將為你們而犧牲。\n"
      + "(雙手舉起聖體，置於聖盤內，請安)\n"
    ))
     + ((
      "成聖血\n"
      + "主祭: 晚餐後，祂同樣拿起杯來， (雙手拿聖爵，略舉起) 又感謝了，交給\n"
      + "祂的門徒說:\n"
      + "你們大家拿去喝:\n"
      + "這一杯就是我的血，\n"
      + "新而永久的盟約之血，\n"
      + "將為你們和眾人傾流，\n"
      + "以赦免罪惡。\n"
      + "你們要這樣做、來紀念我。\n"
      + "(雙手舉起聖爵，置於聖體布上，請安)\n"
      + "祝聖後的歡呼(起立)\n"
      + "主祭:信德的奧蹟:\n"
      + "第一式\n"
      + "信友: 基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的\n"
      + "來臨。\n"
      + "第二式\n"
      + "信友: 基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮\n"
      + "的來臨。\n"
      + "第三式\n"
      + "信友: 救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我\n"
      + "們。\n"
    )
     + (
      "主祭: 上主，因此我們紀念基督的聖死與復活，向祢奉獻生命之糧、救恩\n"
      + "之杯，感謝祢使我們得在祢台前，侍奉祢。"
      + "我們懇求祢，使我們分\n"
      + "享基督的聖體聖血，並因聖神合而為一。\n"
      + "上主，求祢垂念普世的教會，使祢的子民偕同我們的教宗方濟各、\n"
      + "台北總教區的主教若翰，與所有主教，以及全體聖職人員、都在愛\n"
      + "德中日趨完善。\n"
      + "(追思彌撒中可以加念此節)\n"
      + "求祢垂念祢的僕人 (某某)，祢(今天)從人世將他(她)召回。\n"
      + "他(她)既因聖洗和祢的聖子一樣的死亡，求祢也使他(她)和\n"
      + "祢的聖子一樣的復活。\n"
      + "求祢也垂念懷著復活的希望而安息的兄弟姊妺;並求祢垂念我們\n"
      + "的祖先和所有去世的人，使他們享見祢光輝的聖容。\n"
      + "求祢垂念我們眾人，使我們得與天主之母童貞榮福瑪利亞、諸聖\n"
      + "宗徒，以及祢所喜愛的歷代聖人，共享永生;\n"
      + "(合掌)並使我們藉\n"
      + "著祢的聖子耶穌基督，讚美祢、顯揚祢。\n"
      + "聖三頌\n"
      + "主祭: 全能的天主聖父，一切崇敬和榮耀、藉著基督，偕同基督，在基督\n"
      + "內，並聯合聖神，都歸於祢，直到永遠。\n"
      + "信友:阿們。\n"
      + "-下接領聖體禮。"
    ))),
    "3": (((
      "感恩經第三式\n"
      + "主祭伸手念:\n"
      + "主祭: 上主，祢實在是神聖的，祢所創造的萬物、理當讚美祢:因為祢藉\n"
      + "著祢的聖子、我們的主耶穌基督，以聖神的德能，養育聖化萬物，\n"
      + "又不斷為祢召集子民，好能時時處處，向祢呈上純潔的祭獻。\n"
      + "主祭合掌，覆手於祭品上:\n"
      + "主祭: 上主，所以我們懇求祢，藉著聖神，聖化我們獻給祢的這些禮品，\n"
      + "(合掌，在祭餅和聖爵上畫十字)使成為祢的聖子、我們的主耶穌基督\n"
      + "的聖體 ✠ 聖血，(合掌)我們遵照祂的命令，舉行這項奧蹟。\n"
      + "成聖體(清晰朗誦下列經文)\n"
      + "主祭: 祂在被出賣的那個晚上， (雙手拿祭餅，略舉起) 拿起麵餅，感謝讚\n"
      + "頌祢，把麵餅分開，交給祂的門徒說:(稍微俯身)\n"
      + "你們大家拿去吃:\n"
      + "這就是我的身體，\n"
      + "將為你們而犧牲。\n"
      + "(雙手舉起聖體，再放回聖盤內，請安)\n"
      + "成聖血\n"
      + "主祭: 晚餐後，祂同樣拿起杯來， (雙手拿聖爵，略舉起) 感謝讚頌祢，交\n"
      + "給祂的門徒說:(稍微俯身)\n"
      + "你們大家拿去喝:\n"
    )
     + (
      "這一杯就是我的血，\n"
      + "新而永久的盟約之血，\n"
      + "將為你們和眾人傾流，\n"
      + "以赦免罪惡。\n"
      + "你們要這樣做、來紀念我。\n"
      + "(雙手舉起聖爵，置於聖體布上，請安)\n"
      + "祝聖後的歡呼(起立)\n"
      + "主祭:信德的奧蹟:\n"
      + "第一式\n"
      + "信友: 基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮地\n"
      + "來臨。\n"
      + "第二式\n"
      + "信友: 基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮\n"
      + "的來臨。\n"
      + "第三式\n"
      + "信友: 救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我\n"
      + "們。\n"
      + "主祭伸手念:\n"
      + "主祭: 上主，因此我們紀念祢的聖子為拯救世人所受的苦難，和祂光榮的\n"
      + "復活、升天，並期待祂再度來臨，以感恩的心情，獻上這具有生命\n"
    ))
     + ((
      "的聖祭。\n"
      + "請垂顧祢教會的奉獻，並接受這贖罪的犧牲，求祢使我們藉祢聖子\n"
      + "的聖體聖血得到滋養，並充滿祂的聖神，在基督內成為一心一體。\n"
      + "願聖神使我們成為祢永恆的祭品，得與祢簡選的人，首先與天主之\n"
      + "母童貞榮福瑪利亞、祢的聖宗徒及光榮的殉道者\n"
      + "(和〔本日的聖人\n"
      + "或主保〕聖......)，以及全體聖人，共同繼承天國的產業;我們靠他\n"
      + "們的轉求，不斷的獲得助祐。"
      + "上主，但願這與祢修好之祭，有助於\n"
      + "整個世界的和平與得救，並使旅途中的教會:我們的教宗、我們的\n"
      + "主教、所有主教、聖職人員，以及祢所救贖的全體子民，在信德和\n"
      + "愛德中堅定不移。"
      + "祢既願這大家庭侍立在祢台前，求祢也俯允全家\n"
      + "的願望。"
      + "仁慈的聖父，求祢使散居各處的子女，和祢團聚。\n"
      + "追思彌撒可以念以下經文。\n"
      + "求祢垂念祢的僕人 (某)，祢(今天)從人世將他(她)召回。"
      + "他\n"
      + "(她)既因聖洗和祢的聖子一樣地死亡，求祢也使他(她)和祢的\n"
      + "聖子一樣的復活;將來基督使肉身復活的時候，我們卑微的肉軀，\n"
    )
     + (
      "也能相似祂光榮的身體。"
      + "求祢也垂憐我們的祖先、已亡親友，和所\n"
      + "有在祢寵愛中去世的人，恩准他們進入天國。"
      + "我們也希望將來在天\n"
      + "國，永遠同他們共享祢的光榮:那時祢將擦乾我們的眼淚，因為我\n"
      + "們要親眼看見祢，我們的天主，永遠相似祢，不停地讚美祢。\n"
      + "(合\n"
      + "掌) 以上所求是靠我們的主基督，因為祢藉著祂賜給世界一切美\n"
      + "善。\n"
      + "求祢垂憐我們的祖先、已亡的親友，和所有在祢寵愛中去世的人，\n"
      + "恩准他們進入天國。"
      + "我們也希望將來在天國永遠同他們共享祢的光\n"
      + "榮。\n"
      + "(合掌)以上所求，是靠我們的主基督，因為祢藉著祂賜給世\n"
      + "界一切美善。\n"
      + "聖三頌\n"
      + "主祭一手持聖爵，一手將置有聖體的聖盤，一同舉起念:\n"
      + "主祭: 全能的天主聖父，一切崇敬和榮耀、藉著基督，偕同基督，在基督\n"
      + "內，並聯合聖神，都歸於祢，直到永遠。\n"
      + "信友:阿們。\n"
      + "-下接領聖體禮。"
    ))),
    "4": (((
      "感恩經第四式\n"
      + "頌謝詞\n"
      + "主祭:願主與你們同在。\n"
      + "信友:也與你的心靈同在。\n"
      + "主祭:請舉心向上。\n"
      + "信友:我們全心歸向上主。\n"
      + "主祭:請大家感謝主、我們的天主。\n"
      + "信友:這是理所當然的。\n"
      + "主祭: 聖父，感謝祢、顯揚祢，實在是理所當然的:因為祢是唯一、生\n"
      + "活、真實的天主，萬世以前祢已存在，而且永遠常存，祢居住在無\n"
      + "法接近的光明中;祢也是唯一慈善的天主，又是生命之源:祢創造\n"
      + "了一切，使萬物滿渥祢的恩澤，分享祢的光輝。\n"
      + "因此，無數的天使侍立在祢座前，瞻仰祢的容光，日夜侍奉祢，不\n"
      + "停地頌揚祢。"
      + "我們隨同天使，並代表天下萬物，藉著我們的歌聲，\n"
      + "歡躍稱揚祢的聖名，同聲歌頌:\n"
      + "全體: 聖、聖、聖、上主、萬有的天主，祢的光榮充滿天地。"
      + "歡呼之聲，\n"
      + "響徹雲霄。"
      + "奉上主名而來的，當受讚美。"
      + "歡呼之聲，響徹雲霄。\n"
      + "主祭伸手念:\n"
      + "主祭: 聖父，我們頌揚祢，因為祢是偉大的，以大智大仁創造了萬物，按\n"
      + "照祢的肖像造生了人類，使人管理世界，統馭萬物，只事奉祢，萬\n"
    )
     + (
      "有的創造者。"
      + "人雖然違背了祢的命令，失去了祢的恩寵，祢並沒有\n"
      + "棄置不顧，任其喪亡，反而大發慈悲，向所有的人伸出援助的手，\n"
      + "使尋求祢的人都能找到祢。\n"
      + "祢多次與人訂立盟約，並藉先知教導人類，期待著救恩。"
      + "聖父，祢\n"
      + "愛世人如此之深，時期一滿，祢就派遣祢的唯一聖子，作我們的救\n"
      + "主:祂因聖神降孕，由童貞瑪利亞誕生，除了罪過，度著和我們一\n"
      + "樣的生活。"
      + "祂給窮人傳布救恩的喜訊，向被奴役者宣告自由，為憂\n"
      + "苦者帶來喜樂。"
      + "祂為完成祢的計畫，自我犧牲，又從死者中復活，\n"
      + "摧毀了死亡，再造了生命。\n"
      + "祂為我們死而復活，是要我們不再為自己生活，卻要為祂而生活:\n"
      + "因此，聖父，祂由祢那裡派遣了聖神，這是初次賜給信者的大恩，\n"
      + "使聖神在人間完成祂的事業，聖化一切。\n"
      + "合掌，覆手於祭品上:\n"
      + "主祭: 上主，所以我們懇求祢，派遣聖神聖化這些禮品， (合掌，對祭餅及\n"
      + "聖爵畫十字)使成為我主耶穌基督的聖體 ✠ 聖血，(合掌)以舉行這\n"
      + "項偉大的奧蹟，就是基督留給我們的永恆盟約。\n"
      + "成聖體(清晰朗誦下列經文)\n"
      + "主祭: 聖父，祢顯揚基督的時刻一到，祂又愛祂在世的弟子，愛到了極\n"
      + "點，於是祂在與門徒共進晚餐的時候， (雙手拿祭餅，略舉起) 拿起\n"
      + "麵餅，讚頌了，分開，交給祂的門徒說:(稍微俯身)\n"
    ))
     + ((
      "你們大家拿去吃:\n"
      + "這就是我的身體，\n"
      + "將為你們而犧牲。\n"
      + "(雙手舉起聖體，置於聖盤內，請安)\n"
      + "成聖血\n"
      + "主祭: 祂同樣拿起一杯葡萄酒， (雙手拿聖爵，略舉起) 感謝了，交給祂的\n"
      + "門徒說:(稍微俯身)\n"
      + "你們大家拿去喝:\n"
      + "這一杯就是我的血，\n"
      + "新而永久的盟約之血，\n"
      + "將為你們和眾人傾流，\n"
      + "以赦免罪惡。\n"
      + "你們要這樣做、來紀念我。\n"
      + "(雙手舉起聖爵，置於聖體布上，請安)\n"
      + "祝聖後的歡呼(起立)\n"
      + "主祭:信德的奧蹟:\n"
      + "第一式\n"
      + "信友: 基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的\n"
      + "來臨。\n"
      + "第二式\n"
      + "信友: 基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮\n"
      + "的來臨。\n"
      + "第三式\n"
      + "信友: 救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我\n"
    )
     + (
      "們。\n"
      + "主祭伸手:\n"
      + "主祭: 上主，所以我們現在舉行救恩大典，追念基督的死亡與下降陰間，\n"
      + "宣揚祂的復活與光榮的升天;我們期待著祂榮耀的降來，向祢獻上\n"
      + "祂的聖體聖血，作為祢所歆饗的就是聖祭。\n"
      + "上主，求祢垂顧祢為教會準備的祭品，恩准所有分享同一個餅和同\n"
      + "一杯酒的人，由聖神合為一體，在基督內成為生活的祭品，歌頌祢\n"
      + "的光榮。\n"
      + "上主，現在我們向祢奉獻這聖祭，求祢垂念我們的教宗、我們的主\n"
      + "教、所有主教、聖職人員，求獻彌撒的人，參禮的人，祢的全體子\n"
      + "民，以及誠意尋求祢的人。"
      + "求祢也垂念安息於基督的信眾;並垂念\n"
      + "我們的祖先和所有的亡者，他們的信德只有祢知道。"
      + "仁慈的父，求\n"
      + "祢恩准我們作祢子女的，隨同天主之母童貞榮福瑪利亞，和祢的宗\n"
      + "徒及聖人，共同繼承天國的產業，偕同由罪惡及死亡中解脫的萬\n"
      + "物，\n"
      + "(合掌)藉著我們的主基督頌揚祢，祢藉著祂賜給世界一切美\n"
      + "善。\n"
      + "聖三頌\n"
      + "主祭一手持聖爵，一手持置有聖體的聖盤，一同舉起:\n"
      + "主祭: 全能的天主聖父，一切崇敬和榮耀、藉著基督，偕同基督，在基督\n"
      + "內，並聯合聖神，都歸於祢，直到永遠。\n"
      + "信友:阿們。\n"
      + "-下接領聖體禮。"
    )))
  });
  const z = (speaker, text, rubric) => {
    const line = {};
    if (speaker) line.sp_zh = speaker;
    if (text) line.text_zh = text;
    if (rubric) line.rubric_zh = rubric;
    return line;
  };
  const rubric = text => z('', '', text);
  const part = (id, title, lines, extra) => Object.assign({
    id,
    type: 'part',
    header: {
      zh: title
    },
    lines
  }, extra || {});
  const selectable = (id, title, variants) => ({
    id,
    type: 'selectable',
    header: {
      zh: title
    },
    variants
  });
  const variant = (label, lines) => ({
    label: {
      zh: label
    },
    lines
  });
  function officialPrayerLines(text) {
    return String(text || '').split(/\n+/).map(value => value.trim()).filter(Boolean).map(value => {
      const spoken = value.match(/^(主祭|信友|全體)\s*[:：]\s*(.*)$/u);
      if (spoken) return z(spoken[1], spoken[2]);
      if (/^(?:感恩經第|紀念|節日專用|呼求|成聖|祝聖後|第一式|第二式|第三式|第四式|主祭伸手|主祭覆手|主祭俯身|主祭右手|聖三頌|頌謝詞|特殊禮儀日|主日|聖誕|主顯|復活|耶穌升天|五旬|亡者彌撒|追思已亡|或|然後|－下接|-下接|\()/u.test(value)) return rubric(value);
      return z('', value);
    });
  }
  const ordinary = Object.freeze([{
    id: (
      "1. "
      + "THE INTRODUCTORY RITES"
    ),
    type: 'section',
    zh: '進堂式'
  }, part('1.1 entrance', '進堂詠', [rubric((
    "見專有彌撒經文。"
    + "會眾起立。"
  )), z('主祭', '因父、及子、及聖神之名。'), z('信友', '阿們。')]), selectable('1.2 greeting', '致候詞', {
    A: variant('第一式', [z('主祭', '願天父的慈愛，基督的聖寵，聖神的恩賜與你們同在。'), z('信友', '也與你的心靈同在。')]),
    B: variant('第二式', [z('主祭', '願天父和基督，賜給你們恩寵及平安。'), z('信友', '也賜給你。')]),
    C: variant('第三式', [z('主祭', '願主與你們同在。'), z('信友', '也與你的心靈同在。')])
  }), selectable('1.3 penitential', '懺悔禮', {
    A: variant('第一式', [z('主祭', '各位兄弟姊妹，現在我們大家認罪，虔誠地舉行聖祭。'), rubric('靜默片刻。'), z('全體', '我向全能的天主和各位教友，承認我思、言、行為上的過失。'), rubric('搥胸。'), z('', (
      "我罪、我罪、我的重罪。"
      + "為此，懇請終身童貞聖母瑪利亞、天使、聖人、和你們各位教友，為我祈求上主，我們的天主。"
    )), z('主祭', '願全能的天主垂憐我們，赦免我們的罪，使我們得到永生。'), z('信友', '阿們。')]),
    B: variant('第二式', [z('主祭', '上主，求祢垂憐我們。'), z('信友', '因為我們得罪了祢。'), z('主祭', '上主，求祢大發慈悲。'), z('信友', '施給我們救恩。'), z('主祭', '願全能的天主垂憐我們，赦免我們的罪，使我們得到永生。'), z('信友', '阿們。')]),
    C: variant('第三式', [z('主祭', '各位教友，現在我們大家認罪，虔誠地舉行聖祭。'), rubric('靜默片刻。'), z('主祭', '基督，祢奉命來拯救懺悔的人：求祢垂憐。'), z('信友', '求祢垂憐。'), z('主祭', '基督，祢來召喚罪人：求祢垂憐。'), z('信友', '求祢垂憐。'), z('主祭', '基督，祢在天父面前，為我們轉達：求祢垂憐。'), z('信友', '求祢垂憐。'), z('主祭', '願全能的天主垂憐我們，赦免我們的罪，使我們得到永生。'), z('信友', '阿們。')])
  }), part('1.4 kyrie', '垂憐經', [rubric('若用懺悔禮第三式，則省略。'), z('領', '上主，求祢垂憐。'), z('答', '上主，求祢垂憐。'), z('領', '基督，求祢垂憐。'), z('答', '基督，求祢垂憐。'), z('領', '上主，求祢垂憐。'), z('答', '上主，求祢垂憐。')]), part('1.5 gloria', '光榮頌', [z('全體', (
    "天主在天受光榮：主愛的人在世享平安。"
    + "主、天主、天上的君王，全能的天主聖父，我們為了祢無上的光榮、讚美祢、稱頌祢、朝拜祢、顯揚祢、感謝祢。"
    + "主、耶穌基督、獨生子；主、天主、天主的羔羊，聖父之子；除免世罪者，求祢垂憐我們。"
    + "除免世罪者，求祢俯聽我們的祈禱，坐在聖父之右者，求祢垂憐我們，因為只有祢是聖的，只有祢是主，只有祢是至高無上的。"
    + "耶穌基督，祢和聖神，同享天主聖父的光榮。"
    + "阿們。"
  ))]), part('1.6 collect', '集禱經', [z('主祭', '請大家祈禱。'), rubric((
    "默禱片刻。"
    + "見專有彌撒經文。"
  )), z('信友', '阿們。')]), {
    id: (
      "2. "
      + "THE LITURGY OF THE WORD"
    ),
    type: 'section',
    zh: '聖道禮儀'
  }, part('2.1 reading1', '讀經一', [rubric('坐下。'), z('讀經員', '恭讀……'), z('', '（當日讀經一）'), z('讀經員', '上主的聖言。'), z('信友', '感謝天主。')]), part('2.2 psalm', '答唱詠', [z('', '（當日答唱詠）')]), part('2.3 reading2', '讀經二', [z('讀經員', '恭讀……'), z('', '（當日讀經二）'), z('讀經員', '上主的聖言。'), z('信友', '感謝天主。')]), part('2.4 sequence', '繼抒詠', [z('', '（當日繼抒詠）')]), part('2.5 gospel_accl', '福音前歡呼詞', [z('領', '阿肋路亞。'), rubric('四旬期內，唱《讀經集》列出的福音前短句。'), z('答', '阿肋路亞。'), z('領', '（經句）'), z('答', '阿肋路亞。')]), part('2.6 gospel', '福音', [z('主祭', '願主與你們同在。'), z('信友', '也與你的心靈同在。'), z('主祭', '恭讀……福音。'), z('信友', '主，願光榮歸於祢。'), z('', '（當日福音）'), z('主祭', '上主的聖言。'), z('信友', '基督，我們讚美祢！')]), part('2.7 homily', '講道', [rubric('講道後靜默片刻。')]), selectable('2.8 creed', '信仰宣誓（信經）', {
    A: variant('尼西亞・君士坦丁堡信經', [z('全體', (
      "我信唯一的天主，全能的聖父，天地萬物，無論有形無形，都是祂所創造的。"
      + "我信唯一的主、耶穌基督、天主的獨生子。"
      + "祂在萬世之前，由聖父所生。"
      + "祂是出自天主的天主，出自光明的光明，出自真天主的真天主。"
      + "祂是聖父所生，而非聖父所造，與聖父同性同體，萬物是藉著祂而造成的。"
      + "祂為了我們人類，並為了我們的得救，從天降下。"
    )), rubric('鞠躬。'), z('', (
      "祂因聖神由童貞瑪利亞取得肉軀，而成為人。"
      + "祂在般雀比拉多執政時，為我們被釘在十字架上，受難而被埋葬。"
      + "祂正如聖經所載，第三日復活了。"
      + "祂升了天，坐在聖父的右邊。"
      + "祂還要光榮地降來，審判生者死者，祂的神國萬世無疆。"
      + "我信聖神，祂是主及賦予生命者，由聖父聖子所共發。"
      + "祂和聖父聖子，同受欽崇，同享光榮，祂曾藉先知們發言。"
      + "我信唯一、至聖、至公、從宗徒傳下來的教會。"
      + "我承認赦罪的聖洗，只有一個。"
      + "我期待死人的復活，及來世的生命。"
      + "阿們。"
    ))]),
    B: variant('宗徒信經', [z('全體', (
      "我信全能的天主父，天地萬物的創造者。"
      + "我信父的唯一子，我們的主耶穌基督。"
      + "祂因聖神降孕，由童貞瑪利亞誕生。"
      + "祂在比拉多執政時蒙難，被釘在十字架上，死而安葬。"
      + "祂下降陰府，第三日從死者中復活。"
      + "祂升了天，坐在全能天主父的右邊。"
      + "祂要從天降來，審判生者死者。"
      + "我信聖神。"
      + "我信聖而公教會，諸聖的相通。"
      + "罪過的赦免。"
      + "肉身的復活。"
      + "永恆的生命。"
      + "阿們。"
    ))])
  }), part('2.9 universal_prayer', '信友禱詞', [z('', '（當日信友禱詞）')]), {
    id: (
      "3. "
      + "THE LITURGY OF THE EUCHARIST"
    ),
    type: 'section',
    zh: '聖祭禮儀'
  }, part('3.1 offertory', '預備禮品', [rubric((
    "坐下。"
    + "奉獻詠。"
  )), z('主祭', '上主，萬有的天主，祢賜給我們食糧，我們讚美祢；我們將大地和人類勞苦的果實──麥麵餅，呈獻給祢，使成為我們的生命之糧。'), z('信友', '願天主永受讚美。'), rubric('默念：酒水的攙合，象徵天主取了我們的人性，願我們也分享基督的天主性。'), z('主祭', '上主，萬有的天主，祢賜給我們飲料，我們讚美祢；我們將葡萄樹和人類勞苦的果實──葡萄酒，呈獻給祢，使成為我們的精神飲料。'), z('信友', '願天主永受讚美。'), rubric((
    "鞠躬默念：上主，我們懷著謙遜和痛悔的心情，今天在祢面前舉行祭祀，求祢悅納。"
    + "洗手默念：上主，求祢洗淨我的罪污，滌除我的愆尤。"
  )), z('主祭', '各位兄弟姊妹：請你們祈禱，望全能的天主聖父，收納我和你們共同奉獻的聖祭。'), z('信友', '望上主從你的手中，收納這個聖祭，為讚美並光榮祂的聖名，也為我們和祂整個聖教會的益處。')]), part('3.2 prayer_offerings', '獻禮經', [rubric('見專有彌撒經文。'), z('信友', '阿們。')]), {
    id: '3.3 eucharist',
    type: 'selectable',
    isEucharist: true,
    header: {
      zh: '感恩經'
    },
    variants: {
      '1': {
        label: {
          zh: '感恩經第一式'
        }
      },
      '2': {
        label: {
          zh: '感恩經第二式'
        }
      },
      '3': {
        label: {
          zh: '感恩經第三式'
        }
      },
      '4': {
        label: {
          zh: '感恩經第四式'
        }
      }
    },
    common_dialogue: [z('主祭', '願主與你們同在。'), z('信友', '也與你的心靈同在。'), z('主祭', '請舉心向上。'), z('信友', '我們全心歸向上主。'), z('主祭', '請大家感謝主、我們的天主。'), z('信友', '這是理所當然的。')],
    songs: {},
    sanctus: [z('全體', (
      "聖、聖、聖，上主，萬有的天主，祢的光榮充滿天地。"
      + "歡呼之聲，響徹雲霄。"
      + "奉上主名而來的，當受讚美。"
      + "歡呼之聲，響徹雲霄。"
    ))],
    forms: Object.fromEntries(Object.entries(eucharisticPrayerTexts).map(([key, text]) => [key, officialPrayerLines(text)])),
    amen: []
  }, part('3.4 lords_prayer', '天主經', [z('主祭', '我們既遵從救主的訓示，又承受祂的教導，才敢說：'), z('全體', (
    "我們的天父，願祢的名受顯揚，願祢的國來臨，願祢的旨意奉行在人間，如同在天上。"
    + "求祢今天賞給我們日用的食糧；求祢寬恕我們的罪過，如同我們寬恕別人一樣；不要讓我們陷於誘惑；但救我們免於凶惡。"
  )), z('主祭', '上主，求祢從一切災禍中拯救我們，恩賜我們的時代得享平安；更求祢大發慈悲，保佑我們脫免罪惡，並在一切困擾中，獲得安全，使我們虔誠期待永生的幸福，和救主耶穌的來臨。'), z('信友', '天下萬國，普世權威，一切榮耀，永歸於祢。')]), part('3.5 peace', '平安禮', [z('主祭', (
    "主耶穌基督，祢曾對宗徒們說：「我將平安留給你們，將我的平安賞給你們。」"
    + "求祢不要看我們的罪過，但看祢教會的信德，並按照祢的聖意，使教會安定團結，祢是天主，永生永王。"
  )), z('信友', '阿們。'), z('主祭', '願主的平安常與你們同在。'), z('信友', '也與你的心靈同在。'), z('主祭', '請大家互祝平安。'), rubric('主祭與信友互相鞠躬；然後信友可分二邊，相對鞠躬。')]), part('3.6 lamb', '擘餅及羔羊頌', [rubric('主祭默念：願我們的主耶穌基督聖體聖血的攙合，使我們領受的人獲得永生。'), z('全體', '除免世罪的天主羔羊，求祢垂憐我們。'), z('', '除免世罪的天主羔羊，求祢垂憐我們。'), z('', '除免世罪的天主羔羊，求祢賜給我們平安。')]), part('3.7 communion_rite', '領聖體', [rubric('主祭默念領聖體前經。'), z('主祭', (
    "請看，天主的羔羊；請看，除免世罪者。"
    + "蒙召來赴聖宴的人是有福的。"
  )), z('全體', '主，我當不起祢到我心裡來，只要祢說一句話，我的靈魂就會痊癒。'), rubric('信友前往恭領聖體。')]), part('3.8 communion', '領主詠', [rubric((
    "見專有彌撒經文。"
    + "當主祭領聖體時，就開始唱領主詠。"
  )), z('', '（當日領主詠）')]), part('3.9 prayer_after', '領聖體後經', [z('主祭', '請大家祈禱。'), rubric('見專有彌撒經文。'), z('信友', '阿們。')]), {
    id: (
      "4. "
      + "THE CONCLUDING RITES"
    ),
    type: 'section',
    zh: '禮成式'
  }, part('4.1 announcement', '報告事項', [rubric('如有需要，作簡短報告。')]), selectable('4.2 blessing', '降福', {
    A: variant('普通降福', [z('主祭', '願主與你們同在。'), z('信友', '也與你的心靈同在。'), z('主祭', '願全能的天主，聖父、聖子 ✠、聖神，降福你們。'), z('信友', '阿們。')])
  }), selectable('4.3 dismissal', '遣散', {
    A: variant('彌撒禮成', [z('主祭', '彌撒禮成！'), z('信友', '感謝天主。')]),
    B: variant('傳揚福音', [z('主祭', '去傳揚上主的福音！'), z('信友', '感謝天主。')]),
    C: variant('以生活光榮天主', [z('主祭', '平安回去，在生活中光榮天主！'), z('信友', '感謝天主。')]),
    D: variant('平安回去', [z('主祭', '平安回去！'), z('信友', '感謝天主。')])
  }), part('4.4 final_song', '禮成詠', [rubric('唱合適的禮成詠。')])]);

  // V27.7: sentence/phrase rows follow the Korean ordinary's slots. Keep
  // the CRBC wording and word order; an empty row is preferable to repeating
  // a whole prayer beside every Korean sentence. Creed keys are A=apostles,
  // B=Nicene in the shared schema, unlike the order in the printed appendix.
  const byPart = suffix => ordinary.find(item => item.id.endsWith(' ' + suffix));
  const phraseRows = (text, speaker = '全體') => text.split('|').map((text, index) => z(index === 0 ? speaker : '', text));
  const setRows = (id, text, speaker) => {
    byPart(id).lines = phraseRows(text, speaker);
  };
  byPart('sequence').id = '2.4 Sequence';
  byPart('universal_prayer').id = '2.9 universal';
  byPart('entrance').lines = [rubric((
    "見專有彌撒經文。"
    + "會眾起立。"
  )), z('', '（當日進堂詠）')];
  for (const option of Object.values(byPart('greeting').variants)) {
    option.lines.unshift(z('主祭', '因父、及子、及聖神之名。'), z('信友', '阿們。'));
  }
  setRows('gloria', (
    "天主在天受光榮：|主愛的人在世享平安。"
    + "|主、天主、天上的君王，|全能的天主聖父，|我們為了祢無上的光榮、|讚美祢、稱頌祢、|朝拜祢、顯揚祢、感謝祢。"
    + "||主、耶穌基督、獨生子；|主、天主、天主的羔羊，|聖父之子；|除免世罪者，求祢垂憐我們。"
    + "|除免世罪者，求祢俯聽我們的祈禱，|坐在聖父之右者，求祢垂憐我們，|因為只有祢是聖的，只有祢是主，只有祢是至高無上的。"
    + "|耶穌基督，祢和聖神，同享天主聖父的光榮。"
    + "|阿們。"
  ));
  const creed = byPart('creed');
  creed.variants = {
    A: variant('宗徒信經', phraseRows((
      "我信全能的天主父，|天地萬物的創造者。"
      + "|我信父的唯一子，我們的主耶穌基督。"
      + "|祂因聖神降孕，由童貞瑪利亞誕生。"
      + "|祂在比拉多執政時蒙難，|被釘在十字架上，死而安葬。"
      + "|祂下降陰府，第三日從死者中復活。"
      + "|祂升了天，坐在全能天主父的右邊。"
      + "|祂要從天降來，審判生者死者。"
      + "|我信聖神。"
      + "|我信聖而公教會，諸聖的相通。"
      + "|罪過的赦免。"
      + "肉身的復活。"
      + "|永恆的生命。"
      + "|阿們。"
    ))),
    B: variant('尼西亞・君士坦丁堡信經', phraseRows((
      "我信唯一的天主，||全能的聖父，天地萬物，無論有形無形，都是祂所創造的。"
      + "|我信唯一的主、耶穌基督、天主的獨生子。"
      + "|祂在萬世之前，由聖父所生。"
      + "|祂是出自天主的天主，出自光明的光明，|出自真天主的真天主。"
      + "祂是聖父所生，而非聖父所造，|與聖父同性同體，萬物是藉著祂而造成的。"
      + "|祂為了我們人類，並為了我們的得救，|從天降下。"
      + "|祂因聖神由童貞瑪利亞取得肉軀，而成為人。"
      + "|祂在般雀比拉多執政時，|為我們被釘在十字架上，受難而被埋葬。"
      + "|祂正如聖經所載，第三日復活了。"
      + "|祂升了天，坐在聖父的右邊。"
      + "|祂還要光榮地降來，審判生者死者，|祂的神國萬世無疆。"
      + "|我信聖神，祂是主及賦予生命者，|由聖父聖子所共發。"
      + "|祂和聖父聖子，同受欽崇，同享光榮，|祂曾藉先知們發言。"
      + "|我信唯一、至聖、至公、從宗徒傳下來的教會。"
      + "|我承認赦罪的聖洗，只有一個。"
      + "|我期待死人的復活，及來世的生命。"
      + "|阿們。"
    )))
  };
  creed.variants.B.lines[10].rubric_zh = '鞠躬。';
  setRows('lords_prayer', (
    "我們既遵從救主的訓示，|又承受祂的教導，才敢說：|我們的天父，|願祢的名受顯揚，|願祢的國來臨，|願祢的旨意奉行在人間，如同在天上。"
    + "|求祢今天賞給我們日用的食糧；|求祢寬恕我們的罪過，|如同我們寬恕別人一樣；|不要讓我們陷於誘惑；|但救我們免於凶惡。"
    + "|上主，求祢從一切災禍中拯救我們，|恩賜我們的時代得享平安；|更求祢大發慈悲，保佑我們脫免罪惡，|並在一切困擾中，獲得安全，|使我們虔誠期待永生的幸福，|和救主耶穌的來臨。"
    + "|天下萬國，普世權威，一切榮耀，永歸於祢。"
  ), '主祭');
  for (const index of [2, 17]) byPart('lords_prayer').lines[index].sp_zh = '信友';
  byPart('lords_prayer').lines[11].sp_zh = '主祭';
  setRows('peace', (
    "主耶穌基督，|祢曾對宗徒們說：|「我將平安留給你們，|將我的平安賞給你們。」"
    + "|求祢不要看我們的罪過，|但看祢教會的信德，|並按照祢的聖意，使教會安定團結，|祢是天主，永生永王。"
    + "|阿們。"
    + "|願主的平安常與你們同在。"
    + "|也與你的心靈同在。"
    + "|請大家互祝平安。"
    + "|"
  ), '主祭');
  for (const index of [8, 10]) byPart('peace').lines[index].sp_zh = '信友';
  for (const index of [9, 11]) byPart('peace').lines[index].sp_zh = '主祭';
  byPart('peace').lines[12] = rubric('主祭與信友互相鞠躬；然後信友可分二邊，相對鞠躬。');
  const lambRubric = byPart('lamb').lines[0].rubric_zh;
  setRows('lamb', (
    "除免世罪的天主羔羊，|求祢垂憐我們。"
    + "|除免世罪的天主羔羊，|求祢垂憐我們。"
    + "|除免世罪的天主羔羊，|求祢賜給我們平安。"
  ));
  byPart('lamb').lines[0].rubric_zh = lambRubric;
  setRows('communion_rite', (
    "請看，天主的羔羊；|請看，除免世罪者。"
    + "|蒙召來赴聖宴的人是有福的。"
    + "|主，我當不起祢到我心裡來，|只要祢說一句話，|我的靈魂就會痊癒。"
    + "|"
  ), '主祭');
  byPart('communion_rite').lines[0].rubric_zh = '主祭默念領聖體前經。';
  byPart('communion_rite').lines[3].sp_zh = '全體';
  byPart('communion_rite').lines[6] = rubric('信友前往恭領聖體。');
  for (const id of ['collect', 'prayer_after']) byPart(id).lines = [z('主祭', '請大家祈禱。'), z('', ''), z('', ''), z('信友', '阿們。')];
  byPart('collect').lines[1].rubric_zh = (
    "默禱片刻。"
    + "見專有彌撒經文。"
  );
  byPart('prayer_after').lines[1].rubric_zh = '見專有彌撒經文。';
  byPart('prayer_offerings').lines = [rubric('見專有彌撒經文。'), z('', ''), z('信友', '阿們。')];
  for (const id of ['reading1', 'reading2']) byPart(id).lines = [z('', ''), z('讀經員', '恭讀……'), z('', ''), z('讀經員', '上主的聖言。'), z('信友', '感謝天主。')];
  byPart('reading1').lines[0].rubric_zh = '坐下。';
  const penitential = byPart('penitential');
  const invitation = [z('主祭', '各位兄弟姊妹，'), z('', '現在我們大家認罪，虔誠地舉行聖祭。'), rubric('靜默片刻。')];
  const absolution = [z('主祭', '願全能的天主垂憐我們，赦免我們的罪，'), z('', '使我們得到永生。'), z('信友', '阿們。')];
  penitential.variants.A.lines = [...invitation, ...phraseRows((
    "我向全能的天主|和各位教友，|承認我思、言、行為上的過失。"
    + "||我罪、我罪、我的重罪。"
    + "|為此，懇請|終身童貞聖母瑪利亞、天使、聖人、和你們各位教友，|為我祈求上主，我們的天主。"
  )), ...absolution];
  penitential.variants.A.lines[7].rubric_zh = '搥胸。';
  penitential.variants.B.lines = [...invitation, ...penitential.variants.B.lines.slice(0, 4), ...absolution];
  penitential.variants.C.lines = [...invitation, ...penitential.variants.C.lines.slice(2, 8), ...absolution];
  const offertoryRubrics = byPart('offertory').lines.filter(line => line.rubric_zh).map(line => line.rubric_zh);
  setRows('offertory', (
    "|上主，萬有的天主，|祢賜給我們食糧，我們讚美祢；|我們將大地和人類勞苦的果實──麥麵餅，呈獻給祢，|使成為我們的生命之糧。"
    + "|願天主永受讚美。"
    + "|上主，萬有的天主，|祢賜給我們飲料，我們讚美祢；|我們將葡萄樹和人類勞苦的果實──葡萄酒，呈獻給祢，|使成為我們的精神飲料。"
    + "|願天主永受讚美。"
    + "||各位兄弟姊妹：|請你們祈禱，|望全能的天主聖父，收納我和你們共同奉獻的聖祭。"
    + "|望上主從你的手中，收納這個聖祭，|為讚美並光榮祂的聖名，|也為我們和祂整個聖教會的益處。"
  ), '');
  for (const index of [1, 6, 12]) byPart('offertory').lines[index].sp_zh = '主祭';
  for (const index of [5, 10, 15]) byPart('offertory').lines[index].sp_zh = '信友';
  byPart('offertory').lines[0].rubric_zh = offertoryRubrics[0];
  byPart('offertory').lines[6].rubric_zh = offertoryRubrics[1];
  byPart('offertory').lines[11].rubric_zh = offertoryRubrics[2];
  byPart('kyrie').lines[1].rubric_zh = byPart('kyrie').lines[0].rubric_zh;
  byPart('kyrie').lines.shift();
  byPart('eucharist').sanctus = phraseRows((
    "聖、聖、聖，|上主，萬有的天主，|祢的光榮充滿天地。"
    + "|歡呼之聲，響徹雲霄。"
    + "|奉上主名而來的，當受讚美。"
    + "|歡呼之聲，響徹雲霄。"
  ));
  // PDF line endings are physical wraps, not prayer sentence boundaries.
  // Reflow spoken passages while retaining every rubric and speaker change.
  const sentenceRows = lines => {
    const reflowed = [];
    for (const line of lines) {
      const last = reflowed[reflowed.length - 1];
      if (last && last.text_zh && line.text_zh && !line.sp_zh && !line.rubric_zh && !/[。！？：」]$/u.test(last.text_zh)) last.text_zh += line.text_zh;else reflowed.push({
        ...line
      });
    }
    return reflowed.flatMap(line => {
      if (!line.text_zh) return [line];
      const phrases = line.text_zh.match(/[^。！？；]+[。！？；]?[」』]?/gu) || [line.text_zh];
      return phrases.map((text, index) => ({
        ...line,
        text_zh: text,
        sp_zh: index ? '' : line.sp_zh || '',
        rubric_zh: index ? '' : line.rubric_zh || ''
      }));
    });
  };
  const eucharist = byPart('eucharist');
  eucharist.forms = Object.fromEntries(Object.entries(eucharist.forms).map(([key, lines]) => [key, sentenceRows(lines)]));
  byPart('blessing').variants.A.lines = [z('主祭', '願主與你們同在。'), z('信友', '也與你的心靈同在。'), z('', ''), z('主祭', '願全能的天主，聖父、聖子 ✠、聖神，'), z('', '降福你們。'), z('信友', '阿們。')];
  // MASS_DATA_EDITOR_OVERRIDES_START
  const ordinaryEditorOverrides = [
    {
      "replace": {
        "entryId": "2.4 Sequence",
        "relativePath": [
          "lines"
        ],
        "rows": [
          {
            "text_zh": "（當日繼抒詠…）",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        1
      ],
      "value": {
        "id": "1.1 entrance",
        "type": "part",
        "header": {
          "zh": "進堂詠"
        },
        "lines": [
          {
            "rubric_zh": "如果沒有唱入會歌，可以一起唱入會歌。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          },
          {
            "text_zh": "（當日進堂詠…）",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        2
      ],
      "value": {
        "id": "1.2 greeting",
        "type": "selectable",
        "header": {
          "zh": "致候詞"
        },
        "variants": {
          "A": {
            "label": {
              "zh": "第一式"
            },
            "lines": [
              {
                "text_zh": "因父、及子、及聖神之名。",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "願天父的慈愛，基督的聖寵，聖神的恩賜與你們同在。",
                "__massEditorPairKeys": {
                  "text_zh": "2:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "也與你的心靈同在。",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "B": {
            "label": {
              "zh": "第二式"
            },
            "lines": [
              {
                "text_zh": "因父、及子、及聖神之名。",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "願天父和基督，賜給你們恩寵及平安。",
                "__massEditorPairKeys": {
                  "text_zh": "2:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "也與你的心靈同在。",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "C": {
            "label": {
              "zh": "第三式"
            },
            "lines": [
              {
                "text_zh": "因父、及子、及聖神之名。",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "願主與你們同在。",
                "__massEditorPairKeys": {
                  "text_zh": "2:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "也與你的心靈同在。",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "D": {
            "lines": [
              {
                "text_zh": "因父、及子、及聖神之名。",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "願平安與你同在。",
                "__massEditorPairKeys": {
                  "text_zh": "2:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "也與你的心靈同在。",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "信友"
              }
            ]
          }
        }
      }
    },
    {
      "path": [
        3
      ],
      "value": {
        "id": "1.3 penitential",
        "type": "selectable",
        "header": {
          "zh": "懺悔禮"
        },
        "variants": {
          "A": {
            "label": {
              "zh": "第一式"
            },
            "lines": [
              {
                "text_zh": "各位兄弟姊妹，現在我們大家認罪，",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "虔誠地舉行聖祭。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                }
              },
              {
                "rubric_zh": "靜默片刻。",
                "__massEditorPairKeys": {
                  "rubric_zh": "2:rubric"
                },
                "rubricInset_zh": true
              },
              {
                "text_zh": "我向全能的天主",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "全體"
              },
              {
                "text_zh": "和各位教友，",
                "__massEditorPairKeys": {
                  "text_zh": "4:text"
                }
              },
              {
                "text_zh": "承認我思、言、行為上的過失。",
                "__massEditorPairKeys": {
                  "text_zh": "5:text"
                }
              },
              {},
              {
                "text_zh": "",
                "__massEditorPairKeys": {
                  "text_zh": "7:text"
                }
              },
              {
                "rubric_zh": "搥胸。",
                "__massEditorPairKeys": {
                  "rubric_zh": "7:rubric"
                },
                "rubricInset_zh": true
              },
              {
                "text_zh": "<u>我罪、我罪、我的重罪。</u>",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793688451401-3:text"
                }
              },
              {
                "text_zh": "為此，懇請",
                "__massEditorPairKeys": {
                  "text_zh": "8:text"
                }
              },
              {
                "text_zh": "終身童貞聖母瑪利亞、天使、聖人、和你們各位教友，",
                "__massEditorPairKeys": {
                  "text_zh": "9:text"
                }
              },
              {
                "text_zh": "為我祈求上主，我們的天主。",
                "__massEditorPairKeys": {
                  "text_zh": "10:text"
                }
              },
              {
                "text_zh": "願全能的天主垂憐我們，赦免我們的罪，",
                "__massEditorPairKeys": {
                  "text_zh": "11:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "使我們得到永生。",
                "__massEditorPairKeys": {
                  "text_zh": "12:text"
                }
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "13:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "B": {
            "label": {
              "zh": "第二式"
            },
            "lines": [
              {
                "text_zh": "各位兄弟姊妹，現在我們大家認罪，",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "虔誠地舉行聖祭。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                }
              },
              {
                "rubric_zh": "靜默片刻。",
                "__massEditorPairKeys": {
                  "rubric_zh": "2:rubric"
                },
                "rubricInset_zh": true
              },
              {
                "text_zh": "上主，求祢垂憐我們。",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "因為我們得罪了祢。",
                "__massEditorPairKeys": {
                  "text_zh": "4:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "上主，求祢大發慈悲。",
                "__massEditorPairKeys": {
                  "text_zh": "5:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "施給我們救恩。",
                "__massEditorPairKeys": {
                  "text_zh": "6:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "願全能的天主垂憐我們，赦免我們的罪，",
                "__massEditorPairKeys": {
                  "text_zh": "7:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "使我們得到永生。",
                "__massEditorPairKeys": {
                  "text_zh": "8:text"
                }
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "9:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "C": {
            "label": {
              "zh": "第三式"
            },
            "lines": [
              {
                "text_zh": "各位兄弟姊妹，現在我們大家認罪，",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "虔誠地舉行聖祭。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                }
              },
              {
                "rubric_zh": "靜默片刻。",
                "__massEditorPairKeys": {
                  "rubric_zh": "2:rubric"
                },
                "rubricInset_zh": true
              },
              {
                "text_zh": "基督，祢奉命來拯救懺悔的人：求祢垂憐。",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "求祢垂憐。",
                "__massEditorPairKeys": {
                  "text_zh": "4:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "基督，祢來召喚罪人：求祢垂憐。",
                "__massEditorPairKeys": {
                  "text_zh": "5:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "求祢垂憐。",
                "__massEditorPairKeys": {
                  "text_zh": "6:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "基督，祢在天父面前，為我們轉達：求祢垂憐。",
                "__massEditorPairKeys": {
                  "text_zh": "7:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "求祢垂憐。",
                "__massEditorPairKeys": {
                  "text_zh": "8:text"
                },
                "sp_zh": "信友"
              },
              {
                "text_zh": "願全能的天主垂憐我們，赦免我們的罪，",
                "__massEditorPairKeys": {
                  "text_zh": "9:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "使我們得到永生。",
                "__massEditorPairKeys": {
                  "text_zh": "10:text"
                }
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "11:text"
                },
                "sp_zh": "信友"
              }
            ]
          }
        }
      }
    },
    {
      "path": [
        4
      ],
      "value": {
        "id": "1.4 kyrie",
        "type": "part",
        "header": {
          "zh": "垂憐經"
        },
        "lines": [
          {
            "text_zh": "上主，求祢垂憐。",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "領"
          },
          {
            "rubric_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          },
          {
            "text_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793688508839-4:text"
            }
          },
          {
            "text_zh": "上主，求祢垂憐。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "sp_zh": "答"
          },
          {
            "rubric_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "1:rubric"
            }
          },
          {
            "text_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793688521090-5:text"
            }
          },
          {
            "text_zh": "基督，求祢垂憐。",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "sp_zh": "領"
          },
          {
            "rubric_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "2:rubric"
            }
          },
          {
            "text_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793688541246-6:text"
            }
          },
          {
            "text_zh": "基督，求祢垂憐。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "答"
          },
          {
            "rubric_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "3:rubric"
            }
          },
          {
            "text_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793688554794-7:text"
            }
          },
          {
            "text_zh": "上主，求祢垂憐。",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "sp_zh": "領"
          },
          {
            "rubric_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "4:rubric"
            }
          },
          {
            "text_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793688564970-8:text"
            }
          },
          {
            "text_zh": "上主，求祢垂憐。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "sp_zh": "答"
          },
          {
            "rubric_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "5:rubric"
            }
          },
          {
            "text_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793688617347-9:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        5
      ],
      "value": {
        "id": "1.5 gloria",
        "type": "part",
        "header": {
          "zh": "光榮頌"
        },
        "lines": [
          {
            "text_zh": "天主在天受光榮：",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "全體"
          },
          {
            "text_zh": "主愛的人在世享平安。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "text_zh": "主、天主、天上的君王，",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "text_zh": "全能的天主聖父，",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "text_zh": "我們為了祢無上的光榮、",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "text_zh": "讚美祢、稱頌祢、",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            }
          },
          {
            "text_zh": "朝拜祢、顯揚祢、感謝祢。",
            "__massEditorPairKeys": {
              "text_zh": "6:text"
            }
          },
          {},
          {
            "text_zh": "主、耶穌基督、獨生子；",
            "__massEditorPairKeys": {
              "text_zh": "8:text"
            }
          },
          {
            "text_zh": "主、天主、天主的羔羊，",
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            }
          },
          {
            "text_zh": "聖父之子；",
            "__massEditorPairKeys": {
              "text_zh": "10:text"
            }
          },
          {
            "text_zh": "除免世罪者，求祢垂憐我們。",
            "__massEditorPairKeys": {
              "text_zh": "11:text"
            }
          },
          {
            "text_zh": "除免世罪者，求祢俯聽我們的祈禱，",
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            }
          },
          {
            "text_zh": "坐在聖父之右者，求祢垂憐我們，",
            "__massEditorPairKeys": {
              "text_zh": "13:text"
            }
          },
          {
            "text_zh": "因為只有祢是聖的，只有祢是主，只有祢是至高無上的。",
            "__massEditorPairKeys": {
              "text_zh": "14:text"
            }
          },
          {
            "text_zh": "耶穌基督，祢和聖神，同享天主聖父的光榮。",
            "__massEditorPairKeys": {
              "text_zh": "15:text"
            }
          },
          {
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "16:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        6
      ],
      "value": {
        "id": "1.6 collect",
        "type": "part",
        "header": {
          "zh": "集禱經"
        },
        "lines": [
          {
            "text_zh": "請大家祈禱。",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "（今日集禱經…）",
            "__massEditorPairKeys": {
              "text_zh": "1:rubric"
            }
          },
          {},
          {
            "text_zh": "（閉結）",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        8
      ],
      "value": {
        "id": "2.1 reading1",
        "type": "part",
        "header": {
          "zh": "讀經一"
        },
        "lines": [
          {
            "text_zh": "<i><span color=gray>（證道摘要）</span></i>",
            "__massEditorPairKeys": {
              "text_zh": "0:rubric"
            }
          },
          {
            "text_zh": "恭讀……",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "sp_zh": "讀經員"
          },
          {
            "text_zh": "（今天第一讀…）",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793684668415-2:text"
            }
          },
          {},
          {
            "text_zh": "上主的聖言。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "讀經員"
          },
          {
            "text_zh": "感謝天主。",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        9
      ],
      "value": {
        "id": "2.2 psalm",
        "type": "part",
        "header": {
          "zh": "答唱詠"
        },
        "lines": [
          {
            "text_zh": "（應答）",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "答"
          },
          {
            "text_zh": "（聖詠答唱）―  答",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793686169942-1:text"
            },
            "sp_zh": "領"
          }
        ]
      }
    },
    {
      "path": [
        10
      ],
      "value": {
        "id": "2.3 reading2",
        "type": "part",
        "header": {
          "zh": "讀經二"
        },
        "lines": [
          {
            "text_zh": "<i><span color=gray>（證道摘要）</span></i>",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793686392714-2:text"
            }
          },
          {},
          {
            "text_zh": "恭讀……",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "sp_zh": "讀經員"
          },
          {},
          {
            "text_zh": "（今天第二讀…）",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793686428339-3:text"
            }
          },
          {
            "text_zh": "上主的聖言。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "讀經員"
          },
          {
            "text_zh": "感謝天主。",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        12
      ],
      "value": {
        "id": "2.5 gospel_accl",
        "type": "part",
        "header": {
          "zh": "福音前歡呼詞"
        },
        "lines": [
          {
            "text_zh": "（今日福音歡呼頌…）",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        13
      ],
      "value": {
        "id": "2.6 gospel",
        "type": "part",
        "header": {
          "zh": "福音"
        },
        "lines": [
          {
            "text_zh": "願主與你們同在。",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "也與你的心靈同在。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "恭讀……福音。",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "主，願光榮歸於祢。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "（今日福音…）",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "text_zh": "上主的聖言。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "基督，我們讚美祢！",
            "__massEditorPairKeys": {
              "text_zh": "6:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        14
      ],
      "value": {
        "id": "2.7 homily",
        "type": "part",
        "header": {
          "zh": "講道"
        },
        "lines": [
          {
            "rubric_zh": "講道後靜默片刻。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          }
        ]
      }
    },
    {
      "path": [
        15
      ],
      "value": {
        "id": "2.8 creed",
        "type": "selectable",
        "header": {
          "zh": "信仰宣誓（信經）"
        },
        "variants": {
          "A": {
            "label": {
              "zh": "宗徒信經"
            },
            "lines": [
              {
                "text_zh": "我信全能的天主父，",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "全體"
              },
              {
                "text_zh": "天地萬物的創造者。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                }
              },
              {
                "text_zh": "我信父的唯一子，我們的主耶穌基督。",
                "__massEditorPairKeys": {
                  "text_zh": "2:text"
                }
              },
              {
                "rubric_zh": "鞠躬。",
                "__massEditorPairKeys": {
                  "rubric_zh": "3:rubric"
                },
                "rubricInset_zh": true
              },
              {
                "text_zh": "<u> 祂因聖神降孕，由童貞瑪利亞誕生。</u>",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                }
              },
              {
                "text_zh": "祂在比拉多執政時蒙難，",
                "__massEditorPairKeys": {
                  "text_zh": "4:text"
                }
              },
              {
                "text_zh": "被釘在十字架上，死而安葬。",
                "__massEditorPairKeys": {
                  "text_zh": "5:text"
                }
              },
              {
                "text_zh": "祂下降陰府，第三日從死者中復活。",
                "__massEditorPairKeys": {
                  "text_zh": "6:text"
                }
              },
              {
                "text_zh": "祂升了天，坐在全能天主父的右邊。",
                "__massEditorPairKeys": {
                  "text_zh": "7:text"
                }
              },
              {
                "text_zh": "祂要從天降來，審判生者死者。",
                "__massEditorPairKeys": {
                  "text_zh": "8:text"
                }
              },
              {
                "text_zh": "我信聖神。",
                "__massEditorPairKeys": {
                  "text_zh": "9:text"
                }
              },
              {
                "text_zh": "我信聖而公教會，諸聖的相通。",
                "__massEditorPairKeys": {
                  "text_zh": "10:text"
                }
              },
              {
                "text_zh": "罪過的赦免。肉身的復活。",
                "__massEditorPairKeys": {
                  "text_zh": "11:text"
                }
              },
              {
                "text_zh": "永恆的生命。",
                "__massEditorPairKeys": {
                  "text_zh": "12:text"
                }
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "13:text"
                }
              }
            ]
          },
          "B": {
            "label": {
              "zh": "尼西亞・君士坦丁堡信經"
            },
            "lines": [
              {
                "text_zh": "我信唯一的天主，",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "全體"
              },
              {
                "text_zh": "",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793686925955-5:text"
                }
              },
              {},
              {
                "text_zh": "全能的聖父，天地萬物，無論有形無形，都是祂所創造的。",
                "__massEditorPairKeys": {
                  "text_zh": "2:text"
                }
              },
              {
                "text_zh": "我信唯一的主、耶穌基督、天主的獨生子。",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                }
              },
              {
                "text_zh": "祂在萬世之前，由聖父所生。",
                "__massEditorPairKeys": {
                  "text_zh": "4:text"
                }
              },
              {
                "text_zh": "祂是出自天主的天主，出自光明的光明，",
                "__massEditorPairKeys": {
                  "text_zh": "5:text"
                }
              },
              {
                "text_zh": "出自真天主的真天主。祂是聖父所生，而非聖父所造，",
                "__massEditorPairKeys": {
                  "text_zh": "6:text"
                }
              },
              {
                "text_zh": "與聖父同性同體，萬物是藉著祂而造成的。",
                "__massEditorPairKeys": {
                  "text_zh": "7:text"
                }
              },
              {
                "text_zh": "祂為了我們人類，並為了我們的得救，",
                "__massEditorPairKeys": {
                  "text_zh": "8:text"
                }
              },
              {
                "text_zh": "從天降下。",
                "__massEditorPairKeys": {
                  "text_zh": "9:text"
                }
              },
              {
                "rubric_zh": "鞠躬。",
                "__massEditorPairKeys": {
                  "rubric_zh": "11:rubric"
                },
                "rubricInset_zh": true
              },
              {
                "text_zh": " <u>祂因聖神由童貞瑪利亞取得肉軀，而成為人。</u>",
                "__massEditorPairKeys": {
                  "text_zh": "10:text"
                }
              },
              {
                "text_zh": "祂在般雀比拉多執政時，",
                "__massEditorPairKeys": {
                  "text_zh": "11:text"
                }
              },
              {
                "text_zh": "為我們被釘在十字架上，受難而被埋葬。",
                "__massEditorPairKeys": {
                  "text_zh": "12:text"
                }
              },
              {
                "text_zh": "祂正如聖經所載，第三日復活了。",
                "__massEditorPairKeys": {
                  "text_zh": "13:text"
                }
              },
              {
                "text_zh": "祂升了天，坐在聖父的右邊。",
                "__massEditorPairKeys": {
                  "text_zh": "14:text"
                }
              },
              {
                "text_zh": "祂還要光榮地降來，審判生者死者，",
                "__massEditorPairKeys": {
                  "text_zh": "15:text"
                }
              },
              {
                "text_zh": "祂的神國萬世無疆。",
                "__massEditorPairKeys": {
                  "text_zh": "16:text"
                }
              },
              {
                "text_zh": "我信聖神，祂是主及賦予生命者，",
                "__massEditorPairKeys": {
                  "text_zh": "17:text"
                }
              },
              {
                "text_zh": "由聖父聖子所共發。",
                "__massEditorPairKeys": {
                  "text_zh": "18:text"
                }
              },
              {
                "text_zh": "祂和聖父聖子，同受欽崇，同享光榮，",
                "__massEditorPairKeys": {
                  "text_zh": "19:text"
                }
              },
              {
                "text_zh": "祂曾藉先知們發言。",
                "__massEditorPairKeys": {
                  "text_zh": "20:text"
                }
              },
              {
                "text_zh": "我信唯一、至聖、至公、從宗徒傳下來的教會。",
                "__massEditorPairKeys": {
                  "text_zh": "21:text"
                }
              },
              {
                "text_zh": "我承認赦罪的聖洗，只有一個。",
                "__massEditorPairKeys": {
                  "text_zh": "22:text"
                }
              },
              {
                "text_zh": "我期待死人的復活，及來世的生命。",
                "__massEditorPairKeys": {
                  "text_zh": "23:text"
                }
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "24:text"
                }
              }
            ]
          }
        }
      }
    },
    {
      "path": [
        16
      ],
      "value": {
        "id": "2.9 universal",
        "type": "part",
        "header": {
          "zh": "信友禱詞"
        },
        "lines": [
          {
            "text_zh": "弟兄們……",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793687192980-5:text"
            },
            "sp_zh": "主祭"
          },
          {
            "rubric_zh": "當日信友禱詞",
            "__massEditorPairKeys": {
              "rubric_zh": "0:text"
            },
            "rubricInset_zh": true
          },
          {
            "text_zh": " 求主俯聽我們。",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793687195309-7:text"
            },
            "sp_zh": "信友"
          },
          {
            "rubric_zh": "禱詞結束後",
            "__massEditorPairKeys": {
              "rubric_zh": "2:rubric"
            },
            "rubricInset_zh": true
          },
          {
            "text_zh": "全能的主天主……<br>藉著我們的主基督。",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793687194864-6:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793687197519-8:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        18
      ],
      "value": {
        "id": "3.1 offertory",
        "type": "part",
        "header": {
          "zh": "預備禮品"
        },
        "lines": [
          {
            "rubric_zh": "若未唱奉獻詠，可誦唸此祈禱文。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          },
          {
            "rubric_zh": "主祭雙手稍微舉起盛有餅的聖盤，<br>在祭台上方說：",
            "__massEditorPairKeys": {
              "rubric_zh": "1:rubric"
            },
            "rubricInset_zh": true
          },
          {
            "text_zh": "上主，萬有的天主，",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "text_zh": "祢賜給我們食糧，我們讚美祢；",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "text_zh": "我們將大地和人類勞苦的果實──麥麵餅，呈獻給祢，",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "text_zh": "使成為我們的生命之糧。",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "text_zh": "願天主永受讚美。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "sp_zh": "信友"
          },
          {
            "rubric_zh": "主祭雙手稍微舉高祭盤上的聖爵，<br>在祭台上方說：",
            "__massEditorPairKeys": {
              "rubric_zh": "6:rubric"
            },
            "rubricInset_zh": true
          },
          {
            "text_zh": "上主，萬有的天主，",
            "__massEditorPairKeys": {
              "text_zh": "6:text"
            }
          },
          {
            "text_zh": "祢賜給我們飲料，我們讚美祢；",
            "__massEditorPairKeys": {
              "text_zh": "7:text"
            }
          },
          {
            "text_zh": "我們將葡萄樹和人類勞苦的果實──葡萄酒，呈獻給祢，",
            "__massEditorPairKeys": {
              "text_zh": "8:text"
            }
          },
          {
            "text_zh": "使成為我們的精神飲料。",
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            }
          },
          {
            "text_zh": "願天主永受讚美。",
            "__massEditorPairKeys": {
              "text_zh": "10:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793688341721-2:text"
            }
          },
          {
            "rubric_zh": "獻禮甘畢之後",
            "__massEditorPairKeys": {
              "rubric_zh": "editor-1793687436654-9:text"
            },
            "rubricInset_zh": true
          },
          {
            "text_zh": "各位兄弟姊妹：",
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "請你們祈禱，",
            "__massEditorPairKeys": {
              "text_zh": "13:text"
            }
          },
          {
            "text_zh": "望全能的天主聖父，收納我和你們共同奉獻的聖祭。",
            "__massEditorPairKeys": {
              "text_zh": "14:text"
            }
          },
          {
            "text_zh": "望上主從你的手中，收納這個聖祭，",
            "__massEditorPairKeys": {
              "text_zh": "15:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "為讚美並光榮祂的聖名，",
            "__massEditorPairKeys": {
              "text_zh": "16:text"
            }
          },
          {
            "text_zh": "也為我們和祂整個聖教會的益處。",
            "__massEditorPairKeys": {
              "text_zh": "17:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        19
      ],
      "value": {
        "id": "3.2 prayer_offerings",
        "type": "part",
        "header": {
          "zh": "獻禮經"
        },
        "lines": [
          {
            "text_zh": "（今日獻禮經…）",
            "__massEditorPairKeys": {
              "text_zh": "0:rubric"
            },
            "sp_zh": "主祭"
          },
          {},
          {
            "text_zh": "（閉結）",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793687957882-10:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        21
      ],
      "value": {
        "id": "3.4 lords_prayer",
        "type": "part",
        "header": {
          "zh": "天主經"
        },
        "lines": [
          {
            "text_zh": "我們既遵從救主的訓示，",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "又承受祂的教導，才敢說：",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "text_zh": "我們的天父，",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "願祢的名受顯揚，",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "text_zh": "願祢的國來臨，",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "text_zh": "願祢的旨意奉行在人間，如同在天上。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            }
          },
          {
            "text_zh": "求祢今天賞給我們日用的食糧；",
            "__massEditorPairKeys": {
              "text_zh": "6:text"
            }
          },
          {
            "text_zh": "求祢寬恕我們的罪過，",
            "__massEditorPairKeys": {
              "text_zh": "7:text"
            }
          },
          {
            "text_zh": "如同我們寬恕別人一樣；",
            "__massEditorPairKeys": {
              "text_zh": "8:text"
            }
          },
          {
            "text_zh": "不要讓我們陷於誘惑；",
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            }
          },
          {
            "text_zh": "但救我們免於凶惡。",
            "__massEditorPairKeys": {
              "text_zh": "10:text"
            }
          },
          {
            "text_zh": "上主，求祢從一切災禍中拯救我們，",
            "__massEditorPairKeys": {
              "text_zh": "11:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "恩賜我們的時代得享平安；",
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            }
          },
          {
            "text_zh": "更求祢大發慈悲，保佑我們脫免罪惡，",
            "__massEditorPairKeys": {
              "text_zh": "13:text"
            }
          },
          {
            "text_zh": "並在一切困擾中，獲得安全，",
            "__massEditorPairKeys": {
              "text_zh": "14:text"
            }
          },
          {
            "text_zh": "使我們虔誠期待永生的幸福，",
            "__massEditorPairKeys": {
              "text_zh": "15:text"
            }
          },
          {
            "text_zh": "和救主耶穌的來臨。",
            "__massEditorPairKeys": {
              "text_zh": "16:text"
            }
          },
          {
            "text_zh": "天下萬國，普世權威，一切榮耀，永歸於祢。",
            "__massEditorPairKeys": {
              "text_zh": "17:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        22
      ],
      "value": {
        "id": "3.5 peace",
        "type": "part",
        "header": {
          "zh": "平安禮"
        },
        "lines": [
          {
            "text_zh": "主耶穌基督，",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "祢曾對宗徒們說：",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "text_zh": "「我將平安留給你們，",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "text_zh": "將我的平安賞給你們。」",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "text_zh": "求祢不要看我們的罪過，",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "text_zh": "但看祢教會的信德，",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            }
          },
          {
            "text_zh": "並按照祢的聖意，使教會安定團結，",
            "__massEditorPairKeys": {
              "text_zh": "6:text"
            }
          },
          {
            "text_zh": "祢是天主，永生永王。",
            "__massEditorPairKeys": {
              "text_zh": "7:text"
            }
          },
          {
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "8:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "願主的平安常與你們同在。",
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "也與你的心靈同在。",
            "__massEditorPairKeys": {
              "text_zh": "10:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "請大家互祝平安。",
            "__massEditorPairKeys": {
              "text_zh": "11:text"
            },
            "sp_zh": "主祭"
          },
          {
            "rubric_zh": "主祭與信友互相鞠躬；然後信友可分二邊，相對鞠躬。",
            "__massEditorPairKeys": {
              "rubric_zh": "12:rubric"
            }
          }
        ]
      }
    },
    {
      "path": [
        23
      ],
      "value": {
        "id": "3.6 lamb",
        "type": "part",
        "header": {
          "zh": "擘餅及羔羊頌"
        },
        "lines": [
          {
            "rubric_zh": "主祭默念：願我們的主耶穌基督聖體聖血的攙合，使我們領受的人獲得永生。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          },
          {
            "text_zh": "除免世罪的天主羔羊，",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "全體"
          },
          {
            "text_zh": "求祢垂憐我們。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "text_zh": "除免世罪的天主羔羊，",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "text_zh": "求祢垂憐我們。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "text_zh": "除免世罪的天主羔羊，",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "text_zh": "求祢賜給我們平安。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        24
      ],
      "value": {
        "id": "3.7 communion_rite",
        "type": "part",
        "header": {
          "zh": "領聖體"
        },
        "lines": [
          {
            "rubric_zh": "主祭默念領聖體前經。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          },
          {
            "text_zh": "請看，天主的羔羊；",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "請看，除免世罪者。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "text_zh": "蒙召來赴聖宴的人是有福的。",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "text_zh": "主，我當不起祢到我心裡來，",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "全體"
          },
          {
            "text_zh": "只要祢說一句話，",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "text_zh": "我的靈魂就會痊癒。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            }
          },
          {
            "rubric_zh": "信友前往恭領聖體。",
            "__massEditorPairKeys": {
              "rubric_zh": "6:rubric"
            }
          }
        ]
      }
    },
    {
      "path": [
        25
      ],
      "value": {
        "id": "3.8 communion",
        "type": "part",
        "header": {
          "zh": "領主詠"
        },
        "lines": [
          {
            "rubric_zh": "見專有彌撒經文。當主祭領聖體時，就開始唱領主詠。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          },
          {
            "text_zh": "（當日領主詠）",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          }
        ]
      }
    },
    {
      "path": [
        26
      ],
      "value": {
        "id": "3.9 prayer_after",
        "type": "part",
        "header": {
          "zh": "領聖體後經"
        },
        "lines": [
          {
            "text_zh": "請大家祈禱。",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭"
          },
          {
            "rubric_zh": "見專有彌撒經文。",
            "__massEditorPairKeys": {
              "rubric_zh": "1:rubric"
            },
            "rubricInset_zh": true
          },
          {},
          {
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "信友"
          }
        ]
      }
    },
    {
      "path": [
        28
      ],
      "value": {
        "id": "4.1 announcement",
        "type": "part",
        "header": {
          "zh": "報告事項"
        },
        "lines": [
          {
            "rubric_zh": "如有需要，作簡短報告。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          }
        ]
      }
    },
    {
      "path": [
        29
      ],
      "value": {
        "id": "4.2 blessing",
        "type": "selectable",
        "header": {
          "zh": "降福"
        },
        "variants": {
          "A": {
            "label": {
              "zh": "普通降福"
            },
            "lines": [
              {
                "text_zh": "願主與你們同在。",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "也與你的心靈同在。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              },
              {},
              {
                "text_zh": "願全能的天主，聖父、聖子 ✠、聖神，",
                "__massEditorPairKeys": {
                  "text_zh": "3:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "降福你們。",
                "__massEditorPairKeys": {
                  "text_zh": "4:text"
                }
              },
              {
                "text_zh": "阿們。",
                "__massEditorPairKeys": {
                  "text_zh": "5:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "B": {
            "label": {
              "zh": "主教降福"
            },
            "lines": [
              {
                "sp_zh": "主教",
                "text_zh": "願主與你們同在。"
              },
              {
                "sp_zh": "信友",
                "text_zh": "也與你的心靈同在。"
              },
              {
                "sp_zh": "主教",
                "text_zh": "願上主的聖名受頌揚。"
              },
              {
                "sp_zh": "信友",
                "text_zh": "從現在直到永遠。"
              },
              {
                "sp_zh": "主教",
                "text_zh": "上主的聖名是我們的助佑。"
              },
              {
                "sp_zh": "信友",
                "text_zh": "因祂創造了天地。"
              },
              {},
              {
                "sp_zh": "主教",
                "text_zh": "願全能的天主，聖父 ✠、聖子 ✠、聖神 ✠，"
              },
              {
                "text_zh": "降福你們。"
              },
              {
                "sp_zh": "信友",
                "text_zh": "阿們。"
              }
            ]
          }
        }
      }
    },
    {
      "path": [
        30
      ],
      "value": {
        "id": "4.3 dismissal",
        "type": "selectable",
        "header": {
          "zh": "遣散"
        },
        "variants": {
          "A": {
            "label": {
              "zh": "彌撒禮成"
            },
            "lines": [
              {
                "text_zh": "彌撒禮成！",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "感謝天主。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "B": {
            "label": {
              "zh": "傳揚福音"
            },
            "lines": [
              {
                "text_zh": "去傳揚上主的福音！",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "感謝天主。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "C": {
            "label": {
              "zh": "以生活光榮天主"
            },
            "lines": [
              {
                "text_zh": "平安回去，在生活中光榮天主！",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "感謝天主。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              }
            ]
          },
          "D": {
            "label": {
              "zh": "平安回去"
            },
            "lines": [
              {
                "text_zh": "平安回去！",
                "__massEditorPairKeys": {
                  "text_zh": "0:text"
                },
                "sp_zh": "主祭"
              },
              {
                "text_zh": "感謝天主。",
                "__massEditorPairKeys": {
                  "text_zh": "1:text"
                },
                "sp_zh": "信友"
              }
            ]
          }
        }
      }
    },
    {
      "path": [
        31
      ],
      "value": {
        "id": "4.4 final_song",
        "type": "part",
        "header": {
          "zh": "禮成詠"
        },
        "lines": [
          {
            "rubric_zh": "唱合適的禮成詠。",
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            }
          }
        ]
      }
    },
    {
      "path": [
        20
      ],
      "value": {
        "id": "3.3 eucharist",
        "type": "selectable",
        "isEucharist": true,
        "header": {
          "zh": "感恩經"
        },
        "variants": {
          "1": {
            "label": {
              "zh": "感恩經第一式"
            }
          },
          "2": {
            "label": {
              "zh": "感恩經第二式"
            }
          },
          "3": {
            "label": {
              "zh": "感恩經第三式"
            }
          },
          "4": {
            "label": {
              "zh": "感恩經第四式"
            }
          }
        },
        "common_dialogue": [
          {
            "text_zh": "願主與你們同在。",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "也與你的心靈同在。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "請舉心向上。",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "我們全心歸向上主。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "信友"
          },
          {
            "text_zh": "請大家感謝主、我們的天主。",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "這是理所當然的。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "sp_zh": "信友"
          }
        ],
        "songs": {
          "advent_1": {
            "title": {
              "zh": "將臨期頌謝詞（一）（基督的兩次來臨）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1nLa6uleH7HwppYNbFYpKXuj2KgYq6ZVl/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督第一次來臨時，屈尊就卑，降生成人，完成了祢預定的計劃，並為我們開闢了永生的途徑；祂在第二次光榮地來臨時，將使我們獲得我們日夜期待的恩許。"
              },
              {
                "text_zh": "因此，我們隨同天使，總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "advent_2": {
            "title": {
              "zh": "將臨期頌謝詞（二）（對基督的雙重期待）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1-BIpTqmOmn9_HZr-1mFwElOgph8rqd88/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "先知們所預言的基督，童貞聖母以無比的慈愛撫育了祂，若翰報告了祂的來臨，並指出祂已在人間。基督使我們準備慶祝祂誕生的奧蹟：正是要我們清醒祈禱、歡躍讚頌，以期待祂的再度來臨。"
              },
              {
                "text_zh": "因此，我們隨同天使，總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "all_saints": {
            "title": {
              "zh": "諸聖節頌謝詞（天上耶路撒冷是我們的家鄉）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1vNEcY_7TVp87msXD4wA4P1BCQJ0HejXp/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "今天祢允准我們參與祢的聖城、天上的耶路撒冷、我們慈母的慶典；我們那些已獲得榮耀的兄弟姐妹們在那裡永遠讚頌祢。我們在此塵世，渴望藉着他們的榜樣和代禱，克服我們的脆弱，靠着信德欣然奔赴天鄉。"
              },
              {
                "text_zh": "因此，我們隨同所有天使一起讚美祢，同聲歡呼："
              }
            ]
          },
          "angels": {
            "title": {
              "zh": "天使頌謝詞（藉天使讚美天主）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1rVgEYV7bbxWAwzukMkVyqCgNbr9heZwW/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，並在祢的諸位天使身上，不停地讚頌祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "我們讚頌他們的忠實，也就是光榮祢、讚頌祢──他們的創造者。他們享有尊高的榮耀，顯示出祢是何等偉大，超越萬有。"
              },
              {
                "text_zh": "天上的眾天使、藉着基督頌揚祢，我們同他們一起歡欣朝拜，同聲讚頌，不停地歡呼："
              }
            ]
          },
          "annunciation": {
            "title": {
              "zh": "預報救主降生頌謝詞（瑪利亞懷孕永生的聖言）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1FKCDXyxqZTkO8TGd8ahRql18bArEaSWY/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，藉着我們的主基督，時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "天使傳報：基督將要降生救人，居住人間。童貞女以信心接受了這項喜訊，她藉聖神德能的庇蔭，以自己的淨血孕育了祢的聖子，履行了上主對以色列的許諾，實現了萬民的期待。"
              },
              {
                "text_zh": "因此，天上的天使藉着基督朝拜祢、讚頌祢，在祢面前永遠歡欣不已。求祢恩許我們也同他們聯合在一起，同聲歡呼："
              }
            ]
          },
          "apostles_1": {
            "title": {
              "zh": "宗徒頌謝詞（一）（宗徒為天主子民的牧者）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1ZViZh3VO_GvYkDHMYYB7G5QBjYMvBZs8/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢是永恆的善牧，決不離棄祢的羊群，祢藉着宗徒們不斷地守護我們，祢立了他們為祢羊群的牧者，以祢聖子的名義繼續領導我們。"
              },
              {
                "text_zh": "因此，我們隨同天使、總領天使，以及天上諸聖、歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "apostles_2": {
            "title": {
              "zh": "宗徒頌謝詞（二）（教會以宗徒為基礎和見證）"
            },
            "sourceUrl": "https://drive.google.com/file/d/17YJOd4X7RrbZ5lvgmlMusSWUK2BytgoJ/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢曾將祢的教會建基於宗徒身上，使教會在地上成為祢聖潔的永恆標誌，並把天國的福音宣報給普世萬民。"
              },
              {
                "text_zh": "因此，從現在到永遠，我們隨同所有天使，熱誠地向祢謳歌，不停地歡呼："
              }
            ]
          },
          "ascension_1": {
            "title": {
              "zh": "基督升天頌謝詞（一）（升天的奧蹟）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1a0uc0IM_lMSIpqW6fREY89JgbhSjxslC/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為主基督──光榮的君王，戰勝了罪惡和死亡，今天在天使的讚頌聲中，上升天廷，成為天人之間的中保，世人的審判者，萬物的最高主宰。基督升天並非遠離世人，而是要我們追隨祂的芳踪，到達同一的居處；我們原是祂的肢體，祂是我們的首領。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，也同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "ascension_2": {
            "title": {
              "zh": "基督升天頌謝詞（二）（升天的奧蹟）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1I3FtovpkqciZL_A-EadIDgSyX41xmBuc/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，藉着我們的主基督，時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為基督復活以後，曾顯現給祂的全體門徒，在他們面前上升天廷，好使我們分享祂的天主性。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使和所有聖人，也同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "assumption": {
            "title": {
              "zh": "聖母蒙召升天節頌謝詞（聖母升天的榮耀）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1KzK6azc5VKCzTkXjLJ0qwpWyuzz5mLKy/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為童貞聖母今日蒙召升天，是祢教會要達到圓滿境界的開始和典型，也是祢子民在人生旅途中，確切希望和安慰的憑證；祢不願意她在墳墓中腐朽，因為祢的聖子──一切生命的創造者，曾由她取得肉軀而誕生。"
              },
              {
                "text_zh": "因此，我們隨同天使的樂隊，歡天喜地，高聲讚美祢："
              }
            ]
          },
          "baptism_of_the_lord": {
            "title": {
              "zh": "主受洗節頌謝詞"
            },
            "sourceUrl": "https://drive.google.com/file/d/1VbHa5sOFWNRrIFcV1ns2tF2Dji5J1W5x/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢以神奇的奧蹟在約旦河揭示了新的洗禮，使我們藉着天上發出的聲音，相信祢的聖言已居住在人間；祢的聖神藉鴿子的形狀降臨，使我們知道祂為祢的聖子基督傅了喜樂之油，並派遣祂向貧窮人宣講福音。"
              },
              {
                "text_zh": "因此，我們隨同天上諸聖，不停地在地上讚頌祢，向祢齊聲歡呼："
              }
            ]
          },
          "chrism_mass": {
            "title": {
              "zh": "聖油彌撒頌謝詞（論基督之司祭職及司鐸的職務）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1L__kNsK8eUV1X9vbaCR-oGXShZ4FNKJG/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢藉聖神的傅油立祢的唯一子、為新而永久之盟約的大司祭；並以奧妙的措施、使祂的唯一司祭職，在教會內歷久不息。因為基督把祂王者的司祭職，賜給了祂救贖的全體子民；又以兄弟般的真情選拔了某些人，透過覆手禮而分擔祂的司祭聖職。他們應以基督的名義，重行祂救贖人類的祭獻，給祢的子女們擺設逾越聖筵。他們應以愛心領導祢的子民，藉聖道供給他們食糧，藉聖事帶給他們力量。他們應努力效法基督，為侍奉祢、並為拯救弟兄而獻出生命，藉信德與愛德勇敢為祢作證。"
              },
              {
                "text_zh": "因此，我們隨同所有天使，和聖人聖女讚美祢，不停地歡呼："
              }
            ]
          },
          "christ_the_king": {
            "title": {
              "zh": "基督普世君王節頌謝詞（基督是司祭及君王）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1ttC4FDidDFHlqLIrqlUnEBv3dQwWi08S/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢給祢的獨生子、我主基督傅了喜樂之油，立祂為永恆的司祭，普世的聖王。祂在十字架上自作犧牲，成為無玷與修好的祭品，以完成救贖人類的奧蹟。祂使一切受造物歸於祂的權下之後，就將永久而普遍的神國，真理與生命的神國、聖德與恩寵的神國、正義仁愛與和平的神國，呈獻於祢至尊座前。"
              },
              {
                "text_zh": "因此，我們隨同天使、總領天使、以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "common_1": {
            "title": {
              "zh": "通用頌謝詞（一）（藉基督重整萬有）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1w-8m-he5i6UNQjk1x0qGgPbUc2Wy3Ntu/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢願意萬有歸於基督，使我們分享祂的完美。基督尊為天主，却謙抑自下，以十字架上所流的聖血，給世界帶來了和平；因而被高擧在萬有之上，成為信徒永生的根由。"
              },
              {
                "text_zh": "因此，我們隨同天使，總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "common_2": {
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793757907494-4:text"
                }
              },
              {
                "text_zh": "祢以仁愛創造了人類，按公義懲罰了人類，又以慈悲藉着我們的主基督救贖了人類。",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793757916216-5:text"
                }
              },
              {
                "text_zh": "尊威的天主，天使以及天上諸聖，藉着基督讚美祢、欽崇祢、敬畏祢、歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌：",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793757922418-6:text"
                }
              }
            ],
            "title": {
              "zh": "通用頌謝詞（二）（藉基督獲救恩）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1Xd9UMHxVLkMqAmAVT1mpcnt4mRrtSGyV/view"
          },
          "common_3": {
            "title": {
              "zh": "通用頌謝詞（三）（天主是人的創造者與再造者）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1MzdUJh4inzt5KX44CHGjDcJ0qRob_8nv/view",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。",
                "sp_zh": "主祭",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1794991816386-29:text"
                }
              },
              {
                "text_zh": "因為祢是人類的創造者，祢藉着祢鍾愛之子，也是人類極寬仁的再造者。祢創造的萬物應當侍奉祢，祢救贖的子民共同讚美祢，祢的諸聖也全心歌頌祢。",
                "sp_zh": "",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1794991829643-30:text"
                }
              },
              {
                "text_zh": "因此，我們隨同所有天使稱揚祢，不停地歡呼：",
                "sp_zh": "",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1794991836577-31:text"
                }
              }
            ]
          },
          "common_4": {
            "title": {
              "zh": "通用頌謝詞（四）（讚頌天主是天主的恩賜）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1-3Z_6Q5ebfvgUb_5t4XqumBcuGwb4nuF/view",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。",
                "sp_zh": "",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1795055731843-4:text"
                }
              },
              {
                "text_zh": "祢原不需要我們的讚頌，我們對祢知恩報愛的心願，也出自祢的啟發，因為我們的讚頌並不增加祢的內在榮耀，却藉着我們的主基督有益於我們自身的得救。",
                "sp_zh": "",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1795055741852-5:text"
                }
              },
              {
                "text_zh": "因此，我們聯合天上所有天使一起讚頌祢，不停地歡呼：",
                "sp_zh": "",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1795055748300-6:text"
                }
              }
            ]
          },
          "common_5": {
            "title": {
              "zh": "通用頌謝詞（五）（我們宣報基督的奧蹟）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1fWPyNucOjD5hcVKH5kxdhvu_5jt9fkLm/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "我們以熱誠的愛德歌頌基督的死亡，以活潑的信德頌揚祂的復活，以堅強的望德期待祂光榮的來臨。"
              },
              {
                "text_zh": "因此，我們隨同所有天使和聖人，同聲讚美祢，不停地歡呼："
              }
            ]
          },
          "common_6": {
            "title": {
              "zh": "通用頌謝詞（六）（基督帶給我們救恩）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1YEjbWuxnG35UWzw_4qPvtx7ejYEdK75U/view?usp=drive_link",
            "content": [
              {
                "text_zh": "聖父！藉着我們的主耶穌基督，我們時時處處感謝祢：實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督是祢的聖言，祢藉着祂創造了萬有，並派遣祂救贖了我們，祂因聖神降孕，由童貞女誕生。祂奉行祢的旨意，為祢爭取神聖的子民，祂受難時伸開雙手，以戰勝死亡，宣示復活。"
              },
              {
                "text_zh": "因此，我們隨同天使和諸位聖人歌頌祢的光榮，同聲歡呼："
              }
            ]
          },
          "dead_1": {
            "title": {
              "zh": "追思亡者頌謝詞（一）（復活的希望）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1kXV73eaLSdlyHk9Kk5s4BasiXpI0sfkN/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "我們在基督身上有了光榮復活的希望。我們雖為死亡的定律而悲傷，却因永生的許諾而獲得安慰。主，為信仰祢的人，生命只是改變，並非毀滅；我們結束了塵世的旅程，便獲登永遠的天鄉。"
              },
              {
                "text_zh": "因此，我們隨同天使、總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "dead_2": {
            "title": {
              "zh": "追思亡者頌謝詞（二）（基督死了，為使我們生活）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1BkgY-ZRgtCgk0qhnY0xKS7qnOFg-T8w4/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為基督一人接受了死刑，是要我們眾人免除永死；祂甘願獨自受死，是要我們眾人永遠為祢而生活。"
              },
              {
                "text_zh": "因此，我們隨同所有天使讚美祢，歡欣歌頌祢，同聲歡呼："
              }
            ]
          },
          "dead_3": {
            "title": {
              "zh": "追思亡者頌謝詞（三）（基督是生命與復活）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1PBtawz-3O3i0IUuAosEv9hWDa-uEYKwy/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督是世界的救援、人類的生命、亡者的復活。"
              },
              {
                "text_zh": "所有天使藉着基督朝拜祢，在祢面前永遠歡欣歌唱。求祢恩准我們也和他們同聲歡呼："
              }
            ]
          },
          "dedication_of_a_church_2": {
            "title": {
              "zh": "聖堂奉獻頌謝詞（教會為基督的淨配和聖神的宮殿）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1fzHMtEK7tBvw4BnuBj60p7TW3gdsU0Ep/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢屈尊就卑，居住在祈禱之所，常以豐富的恩寵助祐我們；使我們成為祢聖神的宮殿，使我們的生活發出聖潔的光輝。祢又藉着有形的建築物，象徵祢聖子的淨配──聖教會，並以永恆的助祐眷顧她、聖化她，使她成為無數子女的母親而感到欣慰，日後共享天上的榮福。"
              },
              {
                "text_zh": "因此，我們隨同所有天使和聖人一齊讚頌祢，不停地歡呼："
              }
            ]
          },
          "easter_1": {
            "title": {
              "zh": "復活期頌謝詞（一）（真逾越節羔羊）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1bwj3wqb9mmLUqZlvLCmgO5qbvU4uF84e/view?usp=drive_link",
            "content": [
              {
                "text_zh": "上主，我們時時處處歌頌祢，實在是理所當然的：並能使人得救。我們的逾越節羔羊──基督已完成了犧牲，我們更當隆重地讚美祢。"
              },
              {
                "text_zh": "因為基督真是消除世罪的羔羊，祂以聖死摧毀了我們的死亡，並以復活恢復了我們的生命。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "easter_1_day": {
            "title": {
              "zh": "復活期頌謝詞（一）（真逾越節羔羊）（今日）"
            },
            "sourceUrl": "https://drive.google.com/file/d/14bTyxNwhK1NUhGYOsUx4aBoDPvzEFnS8/view?usp=drive_link",
            "content": [
              {
                "text_zh": "上主，我們時時處處歌頌祢，實在是理所當然的：並能使人得救。我們的逾越節羔羊──基督已完成了犧牲，今天我們更當隆重地讚美祢。"
              },
              {
                "text_zh": "因為基督真是消除世罪的羔羊，祂以聖死摧毀了我們的死亡，並以復活恢復了我們的生命。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "easter_1_night": {
            "title": {
              "zh": "復活期頌謝詞（一）（真逾越節羔羊）（今夜）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1fNAywX6ioHMhfJRHn1yztVyqpW80riiD/view?usp=drive_link",
            "content": [
              {
                "text_zh": "上主，我們時時處處歌頌祢，實在是理所當然的：並能使人得救。我們的逾越節羔羊──基督已完成了犧牲，今夜我們更當隆重地讚美祢。"
              },
              {
                "text_zh": "因為基督真是消除世罪的羔羊，祂以聖死摧毀了我們的死亡，並以復活恢復了我們的生命。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "easter_2": {
            "title": {
              "zh": "復活期頌謝詞（二）（在基督內的新生命）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1yqFlYYq7eMoh0qzGCVXYZaTb7LOz1mcU/view?usp=drive_link",
            "content": [
              {
                "text_zh": "上主，我們時時處處歌頌祢，實在是理所當然的，並能使人得救。我們的逾越節羔羊──基督已完成了犧牲，現在我們更當隆重地讚揚祢。"
              },
              {
                "text_zh": "祢藉基督使我們復生，成為光明之子，分享永生，又為信眾開啟了天國之門。因為祂的聖死免除了我們的死亡；祂的復活，使我們重獲生命。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰，同時天上的天使，和所有聖人，同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "easter_3": {
            "title": {
              "zh": "復活期頌謝詞（三）（基督永遠生活並常為我們代禱）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1b_7HWLT-xAnpOgXB-cf9nq4u0xLH511L/view?usp=drive_link",
            "content": [
              {
                "text_zh": "上主，我們時時處處歌頌祢，實在是理所當然的，並能使人得救。我們的逾越節羔羊──基督已完成了犧牲，現在我們更當隆重地讚揚祢。"
              },
              {
                "text_zh": "基督為人捨生，永不再死亡；被人處死，却永遠生活；祂在祢面前，永遠作我們的中保，為我們罪人不斷地獻祭祈禱。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "easter_4": {
            "title": {
              "zh": "復活期頌謝詞（四）（萬物藉逾越奧蹟除舊更新）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1khqKlrCjQTWrffb8uCpXpRvHFmrJ43_E/view?usp=drive_link",
            "content": [
              {
                "text_zh": "上主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。我們的逾越節羔羊──基督已完成了犧牲，現在我們更當隆重地讚揚祢。"
              },
              {
                "text_zh": "因為基督的復活使萬物除舊更新，使墮落的人類恢復了完整的生命。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，也同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "easter_5": {
            "title": {
              "zh": "復活期頌謝詞（五）（基督是司祭又是犧牲）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1ylXMCN2ib7vLs926ieXgaqgkZJ-uSJaI/view?usp=drive_link",
            "content": [
              {
                "text_zh": "上主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。我們的逾越節羔羊──基督已完成了犧牲，現在我們更當隆重地讚揚祢。"
              },
              {
                "text_zh": "基督藉着祂在十字架上的自我犧牲，完成了舊約的祭祀。祂為了拯救我們而把自身奉獻給祢，祂自己充當了司祭、祭臺、和羔羊。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，也同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "epiphany": {
            "title": {
              "zh": "主顯節頌謝詞（基督是萬民之光）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1fMz9AAxGSkxCacq221r9FWCskb8F601i/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢今天在基督內揭示了我們得救的奧蹟，使祂作萬民之光。當祂藉着我們有死的人性出現時，祢又用祂不朽的新光，賜給我們嶄新的生命。"
              },
              {
                "text_zh": "因此，我們隨同天使、總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "eucharist_1": {
            "title": {
              "zh": "聖體頌謝詞（一）（基督的祭獻與聖事）"
            },
            "sourceUrl": "https://drive.google.com/file/d/159dEZuoo-KAnzoUL4pSjbAmcdomeFkPs/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督是真實永恆的司祭，制定了長存的祭禮；首先將自己奉獻於祢，作為救世的祭品，又命令我們為紀念祂而擧行同一祭獻。我們領了祂為人犧牲的聖體，就獲得力量；喝了祂為人傾流的寶血，就滌除罪過。"
              },
              {
                "text_zh": "因此，我們隨同天使、總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "holy_cross": {
            "title": {
              "zh": "光榮十字聖架頌謝詞（十字架是勝利的標記）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1V28MHE5ZWYjEhmkPUSKl3mS1e4rDZLqU/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢藉着我們的主基督，將人類的得救建立在十字聖木上。死亡因樹木而發生，生命却藉十字聖木而復甦；魔鬼因樹木而獲勝，也因聖木而失敗。"
              },
              {
                "text_zh": "尊威的天主！天使以及天上諸聖，藉着基督讚美祢、欽崇祢、敬畏祢、歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "holy_trinity": {
            "title": {
              "zh": "天主聖三節頌謝詞（天主三位一體的奧蹟）"
            },
            "sourceUrl": "https://drive.google.com/file/d/16_X66oSk5HgkfbgvrP1F-kUzCFa_ZAi6/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢和祢的獨生子及聖神，只是一個主、一個天主：不是單獨一位，而是三位一體。我們因着祢的啟示，堅信確認祢的光榮和祢聖子的光榮與聖神的光榮，毫無差別。因此在承認真實永恆的天主時，我們頌揚三位分明、性體唯一、尊威均等。"
              },
              {
                "text_zh": "這就是眾天使與總領天使，以及天上諸聖所讚美的，他們日夜不停、無時或息地歡呼："
              }
            ]
          },
          "immaculate_conception": {
            "title": {
              "zh": "聖母無染原罪頌謝詞（瑪利亞──教會的縮影）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1Kvs87vXUreTWYXHKYOtrtzBr2gYZdp05/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢曾保護了童貞瑪利亞，免受原罪的沾染，使她充滿祢的恩寵，堪做祢聖子的母親，和祂完美無瑕的淨配──聖教會的象徵。她是純潔的貞女，為人類生育了祢的聖子──除免世罪的無玷羔羊；祢又使她凌駕萬民之上，成為祢子民的諸寵中保和聖德楷模。"
              },
              {
                "text_zh": "因此，我們聯合天上的天使，歡欣讚美祢，同聲歡呼："
              }
            ]
          },
          "john_the_baptist": {
            "title": {
              "zh": "聖若翰洗者頌謝詞（聖若翰是基督的前驅）"
            },
            "sourceUrl": "https://drive.google.com/file/d/13ldO22I7QVbJXUHKiNbmsOdCZPz0cCxU/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "我們在祢聖子的前驅、聖若翰的慶辰，一同歌頌祢的偉大。因為祢在所有生於婦女的人當中，以特殊的光榮提拔了他：他在出生以前，已因人類救主的駕臨而歡躍，他的誕生更帶來了莫大的喜樂，眾先知中只有他指出了除罪的羔羊。為了聖化流水，他洗滌了洗禮的創始者，並甘願流血犧牲，為主作了最高的見證。"
              },
              {
                "text_zh": "因此，我們隨同天上的天使和聖人，同聲宣揚祢，稱頌祢，不停地歡呼："
              }
            ]
          },
          "lent_1": {
            "title": {
              "zh": "四旬期頌謝詞（一）（四旬期的精神意義）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1VdeO3OJfxmH8qQJkzFO3RZq9-tOI99N0/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢囑咐我們，每年要洗心革面，歡欣地準備逾越節的慶典，使我們能切實奉行祈禱和仁愛的工作，領受重生的聖事，而獲得祢無比的恩寵，成為祢鍾愛的子女。"
              },
              {
                "text_zh": "因此，我們隨同天使，總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "lent_1st_sunday": {
            "title": {
              "zh": "四旬期第一主日頌謝詞（基督守齋的榜樣）"
            },
            "sourceUrl": "https://drive.google.com/file/d/10EN8Wr42F36tQKBEoOCnafJaZGMu2K3D/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督四十天的嚴齋，樹立了齋戒的模範。祂摧毀了古蛇的陷阱，並教導我們戰勝邪惡，使我們今世以虔誠的心情，慶祝逾越奧蹟，將來也能參加天上永恆的逾越聖筵。"
              },
              {
                "text_zh": "因此，我們隨同天使，和天上諸聖，同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "lent_2": {
            "title": {
              "zh": "四旬期頌謝詞（二）（藉齋戒革新生活）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1dFlUqKHhTnrmo6gbzKgTWZv7x1gXPGuv/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢為了淨化我們的心靈，特別制定了四旬齋期，幫助我們抑制私慾偏情，擺脫世物的困擾，追求永恆的幸福。"
              },
              {
                "text_zh": "因此，我們隨同眾聖人和所有天使，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "lent_2nd_sunday": {
            "title": {
              "zh": "四旬期第二主日頌謝詞（基督在聖山顯容）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1_QySnvTNcy_64rM6PHIE9hD4YgCuXPiW/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督向門徒預告了自己的死亡，在聖山上給他們顯示了自己的光輝，為彰顯法律和先知所作證的真理：人必須經過苦難，才能到達復活的光榮。"
              },
              {
                "text_zh": "因此，我們隨同天朝神聖，稱頌祢的偉大，不停地歡呼："
              }
            ]
          },
          "lent_3": {
            "title": {
              "zh": "四旬期頌謝詞（三）（自制的效益）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1idPqriu6uSicTHi5APdwzGJZmM0zQ4Jo/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢願意我們藉着克己苦身，向祢表示謝恩，壓伏我們的傲氣，並能慷慨賙濟貧窮，效法祢的溫良慈善。"
              },
              {
                "text_zh": "因此，我們隨同眾位天使，同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "lent_3rd_sunday": {
            "title": {
              "zh": "四旬期第三主日頌謝詞（關於撒瑪黎雅婦女）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1U8n3HGLSxalOabtwUDtTEXdznbEPR_s9/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "當基督向撒瑪黎雅婦女要水喝時，祂已賜給了她信德。基督渴求的信德，是要在她心內燃起熱愛天主的火焰。"
              },
              {
                "text_zh": "因此，我們隨同所有天使感謝祢，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "lent_4": {
            "title": {
              "zh": "四旬期頌謝詞（四）（齋戒的效益）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1-hSnYDUJSZL-IMj74w42MjdYUeH5quuS/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢藉着我們的主基督，教我們刻苦齋戒，清心寡欲，培德養性，而獲得賞報。"
              },
              {
                "text_zh": "尊威的天主，天使以及天上諸聖，藉着基督讚美祢、欽崇祢、敬畏祢、歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "lent_4th_sunday": {
            "title": {
              "zh": "四旬期第四主日頌謝詞（人藉基督找到信仰之光）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1TIxZJWs2PT2PV2lH6-SYiavUMq37uV2P/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督藉祂降生的奧蹟引導人類，由黑暗進入信仰的光明；使生於舊日罪惡奴役之下的人類，藉着重生的洗禮，成為祢的子女。"
              },
              {
                "text_zh": "因此，我們隨同天使、和天上諸聖、高唱新歌，讚頌祢的仁慈，感謝祢、朝拜祢，不停地歡呼："
              }
            ]
          },
          "lent_5th_sunday": {
            "title": {
              "zh": "四旬期第五主日頌謝詞（基督復活拉匝祿）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1jDi2mrf656uo5kBAkoMwcDVmRF6dKFCj/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督是真人，為了朋友的死亡而悲傷；祂是永生的天主，使拉匝祿從墳墓中出來：祂憐憫我們人類，藉着聖事賜予我們新生。"
              },
              {
                "text_zh": "因此，我們隨同所有天使，藉着基督永遠歌頌祢的偉大、感謝祢、朝拜祢，不停地歡呼："
              }
            ]
          },
          "martyrs": {
            "sourceVariants": [
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖雅妮"
                },
                "dates": [
                  "2026-01-21"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖雅妮為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖佳德"
                },
                "dates": [
                  "2026-02-05"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖佳德為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖鄭安道及聖保祿．三木等"
                },
                "dates": [
                  "2026-02-06"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖鄭安道及聖保祿．三木等為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖猷定"
                },
                "dates": [
                  "2026-06-01"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖猷定為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖嘉祿．盧安江等殉道者"
                },
                "dates": [
                  "2026-06-03"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖嘉祿．盧安江等殉道者為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖博義"
                },
                "dates": [
                  "2026-06-05"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖博義為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖趙榮司鐸及中華殉道諸聖"
                },
                "dates": [
                  "2026-07-09"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖趙榮司鐸及中華殉道諸聖為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖樂倫"
                },
                "dates": [
                  "2026-08-10"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖樂倫為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢，朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖國柏司鐸"
                },
                "dates": [
                  "2026-08-14"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖國柏司鐸為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖高略及聖啟廉"
                },
                "dates": [
                  "2026-09-16"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖高略及聖啟廉為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖納爵"
                },
                "dates": [
                  "2026-10-17"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖納爵為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖樂山"
                },
                "dates": [
                  "2026-11-12"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖樂山為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力） — 聖永樂司鐸及同伴們"
                },
                "dates": [
                  "2026-11-24"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "因為殉道者聖永樂司鐸及同伴們為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
                  },
                  {
                    "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼/："
                  }
                ]
              }
            ],
            "title": {
              "zh": "殉道聖人頌謝詞（殉道者顯示天主的能力）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1tjbVF2VIASd2ULhbM5R-YMWi3T_Eoy5Z/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為殉道者聖［某］為了宣揚祢的聖名，曾師法基督，傾流了熱血，顯示了祢的奇能：祢藉着我們的主基督，在脆弱的人身上發出力量，祢使弱小者成為意志堅強的證人。"
              },
              {
                "text_zh": "因此，我們隨同天上的天使，一起歌頌祢、朝拜祢，不停地歡呼："
              }
            ]
          },
          "mary_1": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母）"
            },
            "sourceUrl": "https://drive.google.com/file/d/12tZBJq9HGnKZQbb7gaHcUUH0SCtmEw2b/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞的敬禮日，我們讚美祢、稱頌祢、顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_0101": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞──天主之母的慶辰"
            },
            "sourceUrl": "https://drive.google.com/file/d/1sYdeNfFz6HBd7tWSlUPHV9sMduAW7XtK/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞──天主之母的慶辰，我們讚美祢、稱頌祢、顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_0509": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞──中華聖母的慶日"
            },
            "sourceUrl": "https://drive.google.com/file/d/1unrRrDzWoX_EYjonCq_oUJnAIB5I9HAS/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞──中華聖母的慶日，我們讚美祢，稱頌祢，顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_0716": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞的紀念日"
            },
            "sourceUrl": "https://drive.google.com/file/d/1dUB3SKetkHA8eNjrgTc2MuA3tLeQ9O8B/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞的紀念日，我們讚美祢、稱頌祢、顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_0822": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞聖母元后的紀念日"
            },
            "sourceUrl": "https://drive.google.com/file/d/1ceIjD-Xvb-du-8k476gn2YifnhuR_QGu/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞聖母元后的紀念日，我們讚美祢，稱頌祢，顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_0908": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞的誕辰"
            },
            "sourceUrl": "https://drive.google.com/file/d/1iu11OrJRdOimwK_fTlhQJ1PF4D-EZkBx/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞的誕辰，我們讚美祢，稱頌祢，顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_0912": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞聖名的紀念日"
            },
            "sourceUrl": "https://drive.google.com/file/d/1Ba65Hz5UlUyYXgMvU6D-cqqBqeUpRqtI/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞聖名的紀念日，我們讚美祢，稱頌祢，顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_0915": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞的痛苦日"
            },
            "sourceUrl": "https://drive.google.com/file/d/1DqmMWmfyOpXj42A6oKvnPIdBxMSmLDLU/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞的痛苦日，我們讚美祢，稱頌祢，顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_1_1121": {
            "title": {
              "zh": "聖母頌謝詞（一）（救主之母） — 瑪利亞的奉獻日"
            },
            "sourceUrl": "https://drive.google.com/file/d/1w_mySaD2bGg6PdvvHBmiJATBgOzieLrz/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。在這終身童貞瑪利亞的奉獻日，我們讚美祢，稱頌祢，顯揚祢。"
              },
              {
                "text_zh": "她藉聖神的庇蔭孕育了祢的獨生子，保持着童貞的榮耀，給世界帶來了永遠的光明──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢，欽崇祢，敬畏祢，歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "mary_2": {
            "title": {
              "zh": "聖母頌謝詞（二）（教會藉瑪利亞的口讚美天主）"
            },
            "sourceUrl": "https://drive.google.com/file/d/14oq9siX3BNkBCq5PLM2dLUZ0usM6LFsj/view?usp=drive_link",
            "content": [
              {
                "text_zh": "聖父、全能永生的天主，我們看到諸聖得享光榮，便承認祢的奇恩異寵，尤其為了紀念至聖童貞瑪利亞領受的鴻恩，我們要用她的讚美詩感謝祢的寬仁慈愛，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢為整個世界作了奇事，對普世萬民廣施仁慈：祢垂顧了卑微的使女，藉着她賜給人類一位救主──祢的聖子、我們的主耶穌基督。"
              },
              {
                "text_zh": "天上的天使藉着基督永遠歡聚在祢臺前，欽崇祢、頌揚祢的光榮，求祢恩准我們也和他們同聲讚頌："
              }
            ]
          },
          "mary_magdalene": {
            "title": {
              "zh": "聖瑪麗．德蓮頌謝詞"
            },
            "sourceUrl": "https://drive.google.com/file/d/1UgsfARCHQgytT0uhvK6MmSwk8ysuoCz2/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主，全能的天主聖父，祢的慈悲並不少於祢的大能；我們藉着主基督，時時處處感謝祢，實在是理所當然的，並有助於我們獲得救恩。"
              },
              {
                "text_zh": "瑪麗．德蓮深愛在世時的基督，她仰瞻基督在十字架上的聖死，尋覓躺在墓穴的祂，又率先朝拜了由死者中復活的基督。基督在墓園顯現給瑪麗．德蓮，使她成為向使徒報喜的光榮使徒，好使新生命的喜訊，傳至地極。"
              },
              {
                "text_zh": "為此，我們隨同天使和所有聖人，歌頌祢的光榮，不停的歡呼："
              }
            ]
          },
          "mary_mother_of_church": {
            "title": {
              "zh": "教會之母頌謝詞（瑪利亞──教會的楷模和母親）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1wBehrgw7HBBPp0KOhw7xQZZoPzjsmGEB/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主，我們時時處處感謝祢，並在這榮福童貞瑪利亞的慶典中，以適當的讚詞頌揚祢，實在是理所當然的，並有助於我們獲得救恩。"
              },
              {
                "text_zh": "聖母以無玷之心接受了祢的聖言，童貞懷孕；造物主既由她誕生，她也孕育了教會的開始。她站在十字架旁，接受了救主愛的囑咐，把所有因基督的死亡而重生於天的人，收納為自己的兒女。當宗徒們等候祢所預許的聖神時，聖母聯同他們，同心祈禱，成為教會祈禱的楷模。她蒙召進入天上的光榮，以母愛般的關懷，繼續照顧旅途中的教會，保護她走向天鄉，直到主光榮來臨的日子。"
              },
              {
                "text_zh": "為此，我們隨同所有天使、聖人齊聲讚美祢，不停地歡呼："
              }
            ]
          },
          "tw_mary_help_of_christians": {
            "title": {
              "zh": "頌謝詞（榮福貞女為基督子民的母親及助佑）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1jEH-pGxK6-fCyUAeJVZkWzAvUT2CgxXf/view",
            "content": [
              {
                "text_zh": "主，聖父，全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢將無玷童貞瑪利亞、祢聖子的母親、立為基督子民的母親和助佑，使我們賴聖母的保護，勇敢為信仰奮鬥，堅守宗徒們的訓悔，在世海的風浪中安全前進，直到快樂地抵達天上聖城那一天。"
              },
              {
                "text_zh": "因此，我們隨同天使的隊伍，虔誠地歌頌祢，向祢歡呼："
              }
            ]
          },
          "nativity_1": {
            "title": {
              "zh": "聖誕節頌謝詞（一）（基督是光）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1inBtEIWEU9eC35ToPbPpj-hJxA4xosys/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢榮耀的新光，藉着聖子降生的奧蹟，照亮了我們的心目，使我們在祂身上認識降生可見的天主，而嚮慕那不可見的美善。"
              },
              {
                "text_zh": "因此，我們隨同天使、總領天使、以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "nativity_2": {
            "title": {
              "zh": "聖誕節頌謝詞（二）（降生的聖子重整萬有）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1mFS3hBNM5sN36vdbcJ8ZmVcXM-fzUDn-/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉著我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督藉著祂誕生奧蹟的慶典，使人看到那本性不可見的天主，祂原生於萬世之前，卻又開始了人間的生活；祢藉著祂使跌倒的，再站起來；使受損的萬物，恢復完整；使迷失的人類，重返天國之路。"
              },
              {
                "text_zh": "因此，我們隨同眾天使，讚頌、感謝祢，踴躍地歡呼："
              }
            ]
          },
          "nativity_3": {
            "title": {
              "zh": "聖誕節頌謝詞（三）（天人間奇妙的交換）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1WqyvaRoNKRpfkarx8r6_HERRUh85xcNb/view",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "今天基督為我們顯示了一項奇妙的交換：祢的聖子取了我們軟弱的人性，使我們有死的本性，分享祢不朽的榮耀；基督與我們共有同一性體，也使我們與祂共享永生。"
              },
              {
                "text_zh": "因此，我們隨同天使歡躍讚頌祢，不停地歡呼："
              }
            ]
          },
          "ordinary_1": {
            "title": {
              "zh": "常年主日頌謝詞（一）（逾越奧蹟與天主子民）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1koCqNXGYQwzVOOdcp8livZjXruowjDkB/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祂藉着逾越奧蹟完成了神妙的工程；祂使我們擺脫罪惡和死亡的枷鎖，而分享祂的光榮，得稱為特選的民族、王者的司祭、聖潔的邦國、得救的子民。祢召叫我們從黑暗中進入光明，我們要到處稱揚祢的德能。"
              },
              {
                "text_zh": "因此，我們隨同天使、總領天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "ordinary_2": {
            "title": {
              "zh": "常年主日頌謝詞（二）（救恩的奧蹟）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1PPNBW2CdHuToLIOnpPBucRxdrZbIpv7H/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督憐憫人類的罪過，甘願由童貞女降生，受十字架的苦刑，救我們脫離永死；又從死者中復活，賜給我們永生。"
              },
              {
                "text_zh": "因此，我們隨同天使，以及天上諸聖，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "ordinary_3": {
            "title": {
              "zh": "常年主日頌謝詞（三）（藉人而拯救人）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1FGd9v0AhIVZEG4vTPqU96W-JBZiDRJGW/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為我們知道，祢為了救助卑微的人類，甘願屈尊就卑；祢的聖子攝取了可朽的人性，給我們帶來了救恩；如此藉我們的主基督、使我們短暫的人生變為不朽的永生。"
              },
              {
                "text_zh": "因此，天上的天使藉著基督朝拜祢，永遠在祢面前歡欣踴躍。求祢恩准我們也和他們同聲讚頌，不停地歡呼："
              }
            ]
          },
          "ordinary_4": {
            "title": {
              "zh": "常年主日頌謝詞（四）（救恩史）"
            },
            "sourceUrl": "https://drive.google.com/file/d/11Smnf1Jwi2MUVW8kPkimKK2HbgcofqQ0/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為基督的誕生革新了人類的腐舊，祂的苦難洗去了我們的罪惡；祂死而復活、領我們走上了永生之路；祂升了天，給我們開啟了天國之門。"
              },
              {
                "text_zh": "因此，我們隨同天使和聖人，同聲讚頌祢，不停地歡呼："
              }
            ]
          },
          "ordinary_5": {
            "title": {
              "zh": "常年主日頌謝詞（五）（創造的目的）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1czrMPUvmpcdaDxJuN9EG7hiTDys7hbC6/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢創造了宇宙萬物，安排了依次變化的季節。祢特別按照你的肖像造成了人，並使萬物隸屬在人的權下，使人代管祢所創造的一切，並為了祢的美妙化工，藉著我們的主基督，永遠讚頌祢。"
              },
              {
                "text_zh": "因此，我們隨同所有天使，同聲頌揚祢的光榮，不停地歡呼："
              }
            ]
          },
          "ordinary_6": {
            "title": {
              "zh": "常年主日頌謝詞（六）（復活的保證）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1PPLpoM_dXqMuT9212qLeCycBN2C_zkhf/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "我們原是在祢內生活、行動和存在；我們生活在此塵世，不但每日體驗到祢慈愛的溫暖，並且已經把握了永生的保證──聖神的恩賜。祢藉聖神曾使耶穌死而復活，並帶給我們確切的希望：逾越奧蹟將來也必在我們身上完成。。"
              },
              {
                "text_zh": "因此，我們虔誠感謝祢，並隨同所有天使宣揚祢的德能，同聲歡呼："
              }
            ]
          },
          "ordinary_7": {
            "title": {
              "zh": "常年主日頌謝詞（七）（藉基督之服從而得救）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1nIJFywtUMGNzhZ8yOV3h6sDDn9Fh9dud/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢深愛世界，竟為我們派遣了聖子作我們的救主；祢願意祂除了罪以外和我們人一樣，使祢喜愛我們，如同喜愛祢的聖子一樣。由於我們的背命所喪失的恩惠，又藉祢聖子的服從而重新獲得。"
              },
              {
                "text_zh": "因此，我們隨同所有天使和聖人，同聲讚頌祢，不停地歡呼："
              }
            ]
          },
          "ordinary_8": {
            "title": {
              "zh": "常年主日頌謝詞（八）（教會在聖三奧蹟中團結在一起）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1NIQii1gmEQnFPa4fYoN_2nRKdTjSFRRI/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢的子女犯罪，遠離了祢，祢卻藉祢聖子的血及聖神的德能，使他們重新與祢團聚；正如祢和聖子及聖神只是一個天主，祢召叫人類成為一個子民，基督的奧體、聖神的宮殿、祢的教會，來歌頌祢無比的智慧。"
              },
              {
                "text_zh": "因此，我們隨同所有天使歡躍讚美祢，不停地歡呼："
              }
            ]
          },
          "palm_sunday": {
            "title": {
              "zh": "基督苦難主日頌謝詞（無辜者代罪人受苦）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1Anb22hg5QRlUFlTo5LudOjKgSbzPH8Wu/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督清白無罪，却甘願為罪人受苦，代犯人受刑。祂的死亡除去了我們的罪污，祂的復活恢復了我們的生命。"
              },
              {
                "text_zh": "因此，我們隨同所有天使讚美祢，向祢高歌讚頌，不停地歡呼："
              }
            ]
          },
          "passion_1": {
            "title": {
              "zh": "主受難頌謝詞（一）（十字架的大能）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1u0D8ueqoU7jbbx5qioJCG4A5BGm9n-mF/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢的聖子受苦受難，拯救了世界，促使我們讚頌祢的偉大；祢藉十字架的大能，顯示了祢對世界的審判，和被釘死者的勝利。"
              },
              {
                "text_zh": "因此，我們隨同天使，和所有聖人，歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "passion_2": {
            "title": {
              "zh": "主受難頌謝詞（二）（基督受難的勝利）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1eT0OBAr-BYLq9ypd0sZ9e_-Ig3kXLINR/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為基督為救世而受難、和祂光榮復活的日期已經臨近。這是祂克服魔鬼傲慢的日子，是人類得救的偉大慶節。"
              },
              {
                "text_zh": "尊威的天主，天上的天使永遠在祢面前歡欣讚美祢、朝拜祢。求祢恩准我們也和他們謙恭地同聲歡呼："
              }
            ]
          },
          "pastors": {
            "sourceVariants": [
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖方濟．沙雷"
                },
                "dates": [
                  "2026-01-24"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖方濟．沙雷的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖茂德及聖迪德"
                },
                "dates": [
                  "2026-01-26"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖茂德及聖迪德的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他們的宣講教誨我們，祢因他們令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖道茂"
                },
                "dates": [
                  "2026-01-28"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖道茂的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 真福雷永明神父"
                },
                "dates": [
                  "2026-01-30"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度真福雷永明神父的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖若望．鮑思高"
                },
                "dates": [
                  "2026-01-31"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖若望．鮑思高的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖默道和聖啟祿"
                },
                "dates": [
                  "2026-02-14"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖默道和聖啟祿的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他們的宣講教誨我們，祢因他們令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖斐理．乃立司鐸"
                },
                "dates": [
                  "2026-05-26"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖斐理．乃立司鐸的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖博義"
                },
                "dates": [
                  "2026-06-05"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖博義的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖文德主教聖師"
                },
                "dates": [
                  "2026-07-15"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖文德主教聖師的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖納爵"
                },
                "dates": [
                  "2026-07-31",
                  "2026-10-17"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖納爵的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖雅風"
                },
                "dates": [
                  "2026-08-01"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖雅風的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖若翰．衛雅司鐸"
                },
                "dates": [
                  "2026-08-04"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖若翰．衛雅司鐸的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖道明"
                },
                "dates": [
                  "2026-08-08"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖道明的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖碧岳教宗"
                },
                "dates": [
                  "2026-08-21"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖碧岳教宗的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖思定"
                },
                "dates": [
                  "2026-08-28"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖思定的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖國瑞"
                },
                "dates": [
                  "2026-09-03"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖國瑞的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖高略及聖啟廉"
                },
                "dates": [
                  "2026-09-16"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖高略及聖啟廉的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他們的宣講教誨我們，祢因他們令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖業樂"
                },
                "dates": [
                  "2026-09-30"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖業樂的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖嘉祿"
                },
                "dates": [
                  "2026-11-04"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖嘉祿的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖良"
                },
                "dates": [
                  "2026-11-10"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖良的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              },
              {
                "title": {
                  "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會） — 聖瑪定"
                },
                "dates": [
                  "2026-11-11"
                ],
                "content": [
                  {
                    "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
                  },
                  {
                    "text_zh": "祢恩賜祢的教會今天歡度聖瑪定的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。"
                  },
                  {
                    "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼："
                  }
                ]
              }
            ],
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793757661931-1:text"
                }
              },
              {
                "text_zh": "祢恩賜祢的教會今天歡度聖 […] 的紀念日。祢藉聖人善行的榜樣鼓勵我們，祢藉他的宣講教誨我們，祢因他令祢欣喜的祈求時常保祐我們。",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793757664813-2:text"
                }
              },
              {
                "text_zh": "因此，我們隨同天使和諸位聖人，同聲歌頌祢、讚美祢，不停地歡呼：",
                "__massEditorPairKeys": {
                  "text_zh": "editor-1793757700777-3:text"
                }
              }
            ],
            "title": {
              "zh": "牧者聖人頌謝詞（天主藉牧者聖人照顧教會）"
            },
            "sourceUrl": "https://drive.google.com/file/d/18IUmkA9zcme2jLP4QOqAUHlWJPxrgz3i/view"
          },
          "pentecost": {
            "title": {
              "zh": "聖神降臨節頌謝詞（聖神降臨）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1i5oAPBwrlLiYP4HqDwiEkqqqElUO7IyA/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢今天完成了逾越奧蹟，並派遣了聖神降臨到那與基督合一、而蒙召做祢義子的人們身上。在這教會的誕辰，聖神曾使萬民認識天主，並集合各個民族，明認同一的信仰。"
              },
              {
                "text_zh": "因此，普世萬民洋溢着復活的喜樂，踴躍歡騰；同時天上的天使，和所有聖人，也同聲歌頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "peter_and_paul": {
            "title": {
              "zh": "聖伯多祿及聖保祿宗徒頌謝詞（兩位宗徒的不同使命）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1u4kKy9fkadn6ZVdmNP371-kNubO9gsLc/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢恩賜我們今天歡欣慶祝聖伯鐸及聖保祿兩位宗徒的節日；伯鐸首先明認了對基督的信仰，並為以色列子民建立了初期的教會；保祿澈悟了信仰的真義，並響應祢的召喚，作了萬民的導師。如此，他們各以不同的訓誨，聚萬民為一家，擴展了基督的教會。他們現在同受普世的尊敬，獲得了同樣的冠冕。"
              },
              {
                "text_zh": "因此，我們隨同天使和所有聖人歌頌祢，不停地歡呼："
              }
            ]
          },
          "presentation_of_the_lord": {
            "title": {
              "zh": "獻主節頌謝詞（基督來到自己的聖殿）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1b1qMtpqDDD49978sDJ5J-CEE03e0XIsY/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為今天祢的永生聖子獻身於聖殿；西默盎蒙聖神光照，宣稱祂是以色列的榮耀，萬邦的光明。"
              },
              {
                "text_zh": "因此，我們也前去歡迎祢派遣的救主，並與天使和諸聖讚頌祢的光榮，不停地歡呼："
              }
            ]
          },
          "sacred_heart": {
            "title": {
              "zh": "耶穌聖心節頌謝詞（基督的無限慈愛）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1Rh1d9a3xGGP-MUvPgyFBhWLsCRVj1gM2/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "基督愛人至深，甘願被釘在十字架上，為我們作了犧牲；又從祂被刺開的肋旁傾流了血和水，使它成為教會聖事恩寵的泉源；並邀請眾人投奔祂洞開的聖心，歡欣地從救恩的泉源汲取活水。"
              },
              {
                "text_zh": "因此，我們隨同諸位天使及所有聖人，一起讚頌祢，不停地歡呼："
              }
            ]
          },
          "saint_joseph": {
            "title": {
              "zh": "聖若瑟頌謝詞（聖若瑟的使命）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1seaIm4v2rYPpq38pijlvXPefQx9kp4Gb/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，在這聖若瑟的敬禮日，我們以適當的讚詞稱揚祢、歌頌祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "聖若瑟是義人，祢揀選他為天主之母童貞瑪利亞的淨配；他是明智的忠僕，祢立他為聖家之長，代行父職，守護因聖神而降孕的獨生子──我們的主耶穌基督。"
              },
              {
                "text_zh": "尊威的天主！天使和天上諸聖，藉着基督讚美祢、欽崇祢、敬畏祢、歡躍慶賀祢。求祢恩准我們也和他們謙恭地同聲讚頌："
              }
            ]
          },
          "saints_1": {
            "title": {
              "zh": "聖人通用頌謝詞（一）（聖者的榮耀）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1CROyD6FtlQlBDxI7s2-UT6JvKsQrX8ge/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢在聖徒的聚會中享受讚頌；祢表揚他們的功勳，就是表揚祢恩寵的成果。祢使他們的善行，作為我們生活的榜樣；祢使我們與他們共融，而形成一家；祢因他們的轉求，而賜給我們援助。他們的作證使我們信心堅強，從事人生的戰鬥，不致失敗，並能同他們一樣獲取不朽的榮冠。"
              },
              {
                "text_zh": "因此，我們隨同天使和總領天使，以及所有聖人，歌唱讚頌祢，不停地歡呼："
              }
            ]
          },
          "saints_2": {
            "title": {
              "zh": "聖人通用頌謝詞（二）（聖者的活動）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1p2jAlNHS4sYmuHoOscmblhbdzAPo_MSr/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為祢藉着諸聖令人驚奇的信仰，使祢的教會不斷革新和成長，也給我們提供了祢深愛世人的佐證。祢藉他們傑出的榜樣，激勵我們追求至善，祢因他們熱誠的轉求，幫助我們作祢救恩的生活見證。"
              },
              {
                "text_zh": "因此，我們隨同所有天使、聖人，歡欣頌揚祢，高聲向祢歡呼："
              }
            ]
          },
          "transfiguration": {
            "title": {
              "zh": "主顯容頌謝詞（主顯容是一項應許）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1i4lp-Vb5L487YmXm_wdUK5D6n14NZLlb/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "因為基督在祂遴選的證人面前，顯示了自己的榮耀，並用輝煌的光芒，照射了祂那與常人相同的身體。如此準備了門徒的心靈，去接受十字架的凌辱；基督身上發出的奇異光輝，預示祂的整個教會也將充滿光明。"
              },
              {
                "text_zh": "因此，我們隨同天上的天使，在人間常常歌頌祢，稱揚祢，不停地歡呼："
              }
            ]
          },
          "tw_high_priest": {
            "title": {
              "zh": "永恆大司祭耶穌基督頌謝詞"
            },
            "sourceUrl": "https://drive.google.com/file/d/1v3GL8rWtDAX80ameORleyaZbIQmiaXU5/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主，我們時時處處感謝祢，實在是理所當然的："
              },
              {
                "text_zh": "祢使祢的唯一聖子，以聖神傅油，立祂為新約的永恆大司祭，並制訂相稱的、無以言表的制度，在教會中保存祂獨一無二的司祭職。祂不僅以王者司祭職賜予得救的子民，並且以兄弟之情召選一些人，經由覆手而分享祂的聖職。他們以祂的名義重行救贖人類的祭祀，為祢的子女們準備逾越節的盛宴，以愛德領導祢的神聖子民，以善言養育他們，以聖事再造他們。他們為了祢，及弟兄們的得救，而努力效法基督，並堅定地以信德及仁愛為祢作證。"
              },
              {
                "text_zh": "因此，上主，我們隨同天使及諸位聖人同聲讚頌祢，不停地歡呼："
              }
            ]
          },
          "tw_john_baptist_martyrdom": {
            "title": {
              "zh": "聖若翰洗者頌謝詞（論前驅的使命）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1zI2sgv4ZNUyCPGYr-QA99tjayhBbgju2/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主！藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "我們在基督的前驅聖若翰身上，讚美祢的偉大，因為祢在婦女所生的人類中，以特殊的恩寵高擧了他。他在誕生之初，就給人們帶來了莫大的喜樂；未生之前，已因人類救恩的來臨，歡欣踴躍，眾先知中，惟有他指明了贖罪的羔羊。基督本是聖化洗禮的主宰，若翰却用聖化的河水給基督授洗，而且傾流鮮血，為祂作了最高的見證。"
              },
              {
                "text_zh": "因此，我們隨同天上所有天使、聖人，在人間不斷地稱頌祢，永無休止地向祢歡呼："
              }
            ]
          },
          "tw_lunar_new_year": {
            "title": {
              "zh": "春節頌謝詞（除舊更新）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1eBbvyTy2QFTTt7bnHvdw0Z175KaG1ffE/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父，全能永生的天主，藉着我們的主基督，我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "在這新年開始（新春佳節）、擧國歡騰的日子，我們更該感謝祢，因為祢在所創造的宇宙中，以季節的變換，提示我們除舊更新，使我們藉着基督，重獲新生，在天國的道路上，時時邁進。"
              },
              {
                "text_zh": "因此，我們隨同天使和天上諸聖，謙恭地讚頌祢，齊聲歡呼："
              }
            ]
          },
          "virgins_and_religious": {
            "title": {
              "zh": "貞女及會士頌謝詞（獻身於天主之生活的標記）"
            },
            "sourceUrl": "https://drive.google.com/file/d/1tjbVF2VIASd2ULhbM5R-YMWi3T_Eoy5Z/view?usp=drive_link",
            "content": [
              {
                "text_zh": "主、聖父、全能永生的天主！我們時時處處感謝祢，實在是理所當然的，並能使人得救。"
              },
              {
                "text_zh": "祢召選了許多聖人聖女為了天國而獻身於基督，我們在他們身上頌揚祢的神智妙用：祢召叫人類恢復原始的聖潔，使我們今生就已體驗到祢來世賜予的恩惠。"
              },
              {
                "text_zh": "因此，我們隨同天使和諸位聖人，同聲讚頌祢，不停地歡呼："
              }
            ]
          }
        },
        "sanctus": [
          {
            "text_zh": "聖、聖、聖，",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "全體"
          },
          {
            "text_zh": "上主，萬有的天主，",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "text_zh": "祢的光榮充滿天地。",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "text_zh": "歡呼之聲，響徹雲霄。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "text_zh": "奉上主名而來的，當受讚美。",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "dividerAfter": "after-sanctus",
            "text_zh": "歡呼之聲，響徹雲霄。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            }
          }
        ],
        "forms": {
          "1": [
            {
              "text_zh": "至仁慈的聖父，",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "我們仰賴祢的聖子、我們的主耶穌基督，  ",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:1:text"
              }
            },
            {
              "text_zh": "懇求祢悅納  並降福 ✠ 這些聖潔無玷的犧牲; ",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:2:text"
              }
            },
            {
              "text_zh": "我們將這些禮品呈獻給祢，首先是為祢的聖而公教會:",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:3:text"
              }
            },
            {
              "text_zh": "求祢在全球各地賜她 平安與團結，保護她、治理她; ",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:4:text"
              }
            },
            {
              "text_zh": "同時，也為祢的僕人我們的教宗  [某某]、",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:5:text"
              }
            },
            {
              "text_zh": "我們的主教 [某某] 與所有主教，以及所有崇奉真道，忠於大公和宗徒信仰的人們。",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:6:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:te_igitur:7:text"
              }
            },
            {
              "text_zh": "上主，求祢垂念祢的僕婢 [某某] 和所有參禮的人，",
              "__massEditorPairKeys": {
                "text_zh": "canon:living:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "他們的信德和虔誠，是祢所深知的。",
              "__massEditorPairKeys": {
                "text_zh": "canon:living:1:text"
              }
            },
            {
              "text_zh": "我們為他們，或他們為自己和親友，",
              "__massEditorPairKeys": {
                "text_zh": "canon:living:2:text"
              }
            },
            {
              "text_zh": "將這讚頌之祭奉獻給祢以",
              "__massEditorPairKeys": {
                "text_zh": "canon:living:3:text"
              }
            },
            {
              "text_zh": "獲得他們自身的得救，和所希望的身心安全;",
              "__massEditorPairKeys": {
                "text_zh": "canon:living:4:text"
              }
            },
            {
              "text_zh": "他們並向永生真實的天主――祢，呈獻自己的心願。",
              "__massEditorPairKeys": {
                "text_zh": "canon:living:5:text"
              }
            },
            {
              "type": "optionBlock",
              "optionKey": "roman_canon_season",
              "defaultOption": "ordinary",
              "showControl": true,
              "label": {
                "zh": "常年期"
              },
              "options": {
                "ordinary": {
                  "label": {
                    "zh": "常年期"
                  },
                  "lines": [
                    {
                      "text_zh": "我們聯合整個教會，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "首先紀念我們的主耶穌基督天主之母\n\n",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:1:text"
                      }
                    },
                    {
                      "text_zh": "――終身童貞榮福瑪利亞，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:2:text"
                      }
                    },
                    {
                      "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:3:text"
                      }
                    },
                    {
                      "text_zh": "伯鐸和保祿、安德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:4:text"
                      }
                    },
                    {
                      "text_zh": "(雅格、若望、多默、雅格、斐理、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:5:text"
                      }
                    },
                    {
                      "text_zh": "祿茂、瑪竇、西滿和達德：",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:6:text"
                      }
                    },
                    {
                      "text_zh": "理諾、克來、克勉、思德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:7:text"
                      }
                    },
                    {
                      "text_zh": "高略、啟廉、樂倫、利叟、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:8:text"
                      }
                    },
                    {
                      "text_zh": "若望和保祿、高邁和達勉)，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:9:text"
                      }
                    },
                    {
                      "text_zh": "以及所有聖人;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:10:text"
                      }
                    },
                    {
                      "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:11:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:12:text"
                      }
                    }
                  ]
                },
                "christmas": {
                  "label": {
                    "zh": "聖誕"
                  },
                  "lines": [
                    {
                      "text_zh": "我們聯合整個教會，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "共同慶祝這至聖之(夜)日，因為無玷童貞榮福瑪利亞，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:1:text"
                      }
                    },
                    {
                      "text_zh": "給世界產生了救主;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:2:text"
                      }
                    },
                    {
                      "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:3:text"
                      }
                    },
                    {
                      "text_zh": "――終身童貞榮福瑪利亞，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:4:text"
                      }
                    },
                    {
                      "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:5:text"
                      }
                    },
                    {
                      "text_zh": "伯鐸和保祿、安德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:6:text"
                      }
                    },
                    {
                      "text_zh": "(雅格、若望、多默、雅格、斐理、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:7:text"
                      }
                    },
                    {
                      "text_zh": "祿茂、瑪竇、西滿和達德：",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:8:text"
                      }
                    },
                    {
                      "text_zh": "理諾、克來、克勉、思德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:9:text"
                      }
                    },
                    {
                      "text_zh": "高略、啟廉、樂倫、利叟、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:10:text"
                      }
                    },
                    {
                      "text_zh": "若望和保祿、高邁和達勉)，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:11:text"
                      }
                    },
                    {
                      "text_zh": "以及所有聖人;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:12:text"
                      }
                    },
                    {
                      "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:13:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:14:text"
                      }
                    }
                  ]
                },
                "epiphany": {
                  "label": {
                    "zh": "主顯節"
                  },
                  "lines": [
                    {
                      "text_zh": "我們聯合整個教會，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "共同慶祝這至聖之日，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:1:text"
                      }
                    },
                    {
                      "rubric_zh": "因為與祢永遠共享尊榮的、祢的唯一聖子，",
                      "__massEditorPairKeys": {
                        "rubric_zh": "canon:communicantes:2:rubric"
                      },
                      "rubricInset_zh": true
                    },
                    {
                      "text_zh": "以真實的肉體現身人間，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:3:text"
                      }
                    },
                    {
                      "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:4:text"
                      }
                    },
                    {
                      "text_zh": "――終身童貞榮福瑪利亞，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:5:text"
                      }
                    },
                    {
                      "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:6:text"
                      }
                    },
                    {
                      "text_zh": "伯鐸和保祿、安德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:7:text"
                      }
                    },
                    {
                      "text_zh": "(雅格、若望、多默、雅格、斐理、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:8:text"
                      }
                    },
                    {
                      "text_zh": "祿茂、瑪竇、西滿和達德：",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:9:text"
                      }
                    },
                    {
                      "text_zh": "理諾、克來、克勉、思德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:10:text"
                      }
                    },
                    {
                      "text_zh": "高略、啟廉、樂倫、利叟、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:11:text"
                      }
                    },
                    {
                      "text_zh": "若望和保祿、高邁和達勉)，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:12:text"
                      }
                    },
                    {
                      "text_zh": "以及所有聖人;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:13:text"
                      }
                    },
                    {
                      "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:14:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:15:text"
                      }
                    }
                  ]
                },
                "easter": {
                  "label": {
                    "zh": "復活"
                  },
                  "lines": [
                    {
                      "text_zh": "我們聯合整個教會，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "慶祝我們的主耶穌基督、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:1:text"
                      }
                    },
                    {
                      "text_zh": "肉身復活的至聖之(夜)日;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:2:text"
                      }
                    },
                    {
                      "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:3:text"
                      }
                    },
                    {
                      "text_zh": "――終身童貞榮福瑪利亞，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:4:text"
                      }
                    },
                    {
                      "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:5:text"
                      }
                    },
                    {
                      "text_zh": "伯鐸和保祿、安德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:6:text"
                      }
                    },
                    {
                      "text_zh": "(雅格、若望、多默、雅格、斐理、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:7:text"
                      }
                    },
                    {
                      "text_zh": "祿茂、瑪竇、西滿和達德：",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:8:text"
                      }
                    },
                    {
                      "text_zh": "理諾、克來、克勉、思德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:9:text"
                      }
                    },
                    {
                      "text_zh": "高略、啟廉、樂倫、利叟、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:10:text"
                      }
                    },
                    {
                      "text_zh": "若望和保祿、高邁和達勉)，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:11:text"
                      }
                    },
                    {
                      "text_zh": "以及所有聖人;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:12:text"
                      }
                    },
                    {
                      "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:13:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:14:text"
                      }
                    }
                  ]
                },
                "ascension": {
                  "label": {
                    "zh": "耶穌升天"
                  },
                  "lines": [
                    {
                      "text_zh": "我們聯合整個教會，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "慶祝這至聖之日，因為我們的主――祢的唯一聖子，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:1:text"
                      }
                    },
                    {
                      "text_zh": "使祂的天主性結合了我們軟弱的人性，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:2:text"
                      }
                    },
                    {
                      "text_zh": "而把它提升到祢光榮的右邊;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:3:text"
                      }
                    },
                    {
                      "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:4:text"
                      }
                    },
                    {
                      "text_zh": "――終身童貞榮福瑪利亞，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:5:text"
                      }
                    },
                    {
                      "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:6:text"
                      }
                    },
                    {
                      "text_zh": "伯鐸和保祿、安德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:7:text"
                      }
                    },
                    {
                      "text_zh": "(雅格、若望、多默、雅格、斐理、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:8:text"
                      }
                    },
                    {
                      "text_zh": "祿茂、瑪竇、西滿和達德：",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:9:text"
                      }
                    },
                    {
                      "text_zh": "理諾、克來、克勉、思德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:10:text"
                      }
                    },
                    {
                      "text_zh": "高略、啟廉、樂倫、利叟、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:11:text"
                      }
                    },
                    {
                      "text_zh": "若望和保祿、高邁和達勉)，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:12:text"
                      }
                    },
                    {
                      "text_zh": "以及所有聖人;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:13:text"
                      }
                    },
                    {
                      "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:14:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:15:text"
                      }
                    }
                  ]
                },
                "pentecost": {
                  "label": {
                    "zh": "聖神降臨"
                  },
                  "lines": [
                    {
                      "text_zh": "我們聯合整個教會，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "慶祝這五旬節至聖之日，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:1:text"
                      }
                    },
                    {
                      "text_zh": "因為聖神藉著無數的火舌顯現給宗徒們;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:2:text"
                      }
                    },
                    {
                      "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:3:text"
                      }
                    },
                    {
                      "text_zh": "――終身童貞榮福瑪利亞，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:4:text"
                      }
                    },
                    {
                      "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:5:text"
                      }
                    },
                    {
                      "text_zh": "伯鐸和保祿、安德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:6:text"
                      }
                    },
                    {
                      "text_zh": "(雅格、若望、多默、雅格、斐理、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:7:text"
                      }
                    },
                    {
                      "text_zh": "祿茂、瑪竇、西滿和達德：",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:8:text"
                      }
                    },
                    {
                      "text_zh": "理諾、克來、克勉、思德、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:9:text"
                      }
                    },
                    {
                      "text_zh": "高略、啟廉、樂倫、利叟、",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:10:text"
                      }
                    },
                    {
                      "text_zh": "若望和保祿、高邁和達勉)，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:11:text"
                      }
                    },
                    {
                      "text_zh": "以及所有聖人;",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:12:text"
                      }
                    },
                    {
                      "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:13:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:communicantes:14:text"
                      }
                    }
                  ]
                }
              },
              "pairKey": "canon:communicantes:choice"
            },
            {
              "type": "optionBlock",
              "optionKey": "roman_canon_season",
              "defaultOption": "ordinary",
              "showControl": false,
              "label": {
                "zh": "常年期"
              },
              "options": {
                "ordinary": {
                  "label": {
                    "zh": "常年期"
                  },
                  "lines": [
                    {
                      "text_zh": "上主，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:1:text"
                      }
                    },
                    {
                      "text_zh": "使我們一生平安度日，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:2:text"
                      }
                    },
                    {
                      "text_zh": "脫免永罰，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:3:text"
                      }
                    },
                    {
                      "text_zh": "並得列入祢簡選的人群中。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:4:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:5:text"
                      }
                    }
                  ]
                },
                "christmas": {
                  "label": {
                    "zh": "聖誕"
                  },
                  "lines": [
                    {
                      "text_zh": "上主，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:1:text"
                      }
                    },
                    {
                      "text_zh": "使我們一生平安度日，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:2:text"
                      }
                    },
                    {
                      "text_zh": "脫免永罰，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:3:text"
                      }
                    },
                    {
                      "text_zh": "並得列入祢簡選的人群中。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:4:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:5:text"
                      }
                    }
                  ]
                },
                "epiphany": {
                  "label": {
                    "zh": "主顯節"
                  },
                  "lines": [
                    {
                      "text_zh": "上主，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:1:text"
                      }
                    },
                    {
                      "text_zh": "使我們一生平安度日，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:2:text"
                      }
                    },
                    {
                      "text_zh": "脫免永罰，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:3:text"
                      }
                    },
                    {
                      "text_zh": "並得列入祢簡選的人群中。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:4:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:5:text"
                      }
                    }
                  ]
                },
                "easter": {
                  "label": {
                    "zh": "復活"
                  },
                  "lines": [
                    {
                      "text_zh": "上主，我們懇求祢，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "悅納祢的僕人和祢全家所奉獻的這些禮品，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:1:text"
                      }
                    },
                    {
                      "text_zh": "我們特別為所有從水和聖神再生的人們奉獻，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:2:text"
                      }
                    },
                    {
                      "text_zh": "他們全部罪過已獲得赦免。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:3:text"
                      }
                    },
                    {
                      "text_zh": "求祢使我們一生平安度日",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:4:text"
                      }
                    },
                    {
                      "text_zh": "脫免永罰，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:5:text"
                      }
                    },
                    {
                      "text_zh": "並得列入祢簡選的人群中。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:6:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:7:text"
                      }
                    }
                  ]
                },
                "ascension": {
                  "label": {
                    "zh": "耶穌升天"
                  },
                  "lines": [
                    {
                      "text_zh": "上主，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:0:text"
                      },
                      "sp_zh": "主祭"
                    },
                    {
                      "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:1:text"
                      }
                    },
                    {
                      "text_zh": "使我們一生平安度日，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:2:text"
                      }
                    },
                    {
                      "text_zh": "脫免永罰，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:3:text"
                      }
                    },
                    {
                      "text_zh": "並得列入祢簡選的人群中。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:4:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:5:text"
                      }
                    }
                  ]
                },
                "pentecost": {
                  "label": {
                    "zh": "聖神降臨"
                  },
                  "lines": [
                    {
                      "text_zh": "上主，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:0:text"
                      }
                    },
                    {
                      "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:1:text"
                      }
                    },
                    {
                      "text_zh": "使我們一生平安度日，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:2:text"
                      }
                    },
                    {
                      "text_zh": "脫免永罰，",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:3:text"
                      }
                    },
                    {
                      "text_zh": "並得列入祢簡選的人群中。",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:4:text"
                      }
                    },
                    {
                      "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                      "__massEditorPairKeys": {
                        "text_zh": "canon:hanc_igitur:5:text"
                      }
                    }
                  ]
                }
              },
              "pairKey": "canon:hanc_igitur:choice"
            },
            {
              "text_zh": "天主，我們懇求祢，聖化並接受這些禮品，使成為祢歆饗的完美祭獻:就是祢鍾愛之子――我們的主耶穌基督的聖體聖血。",
              "__massEditorPairKeys": {
                "text_zh": "canon:quam_oblationem:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:quam_oblationem:1:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:quam_oblationem:2:text"
              }
            },
            {
              "text_zh": "祂在受難的前夕，  把麵餅拿在祂神聖而可敬的手中，  舉目向天，仰望祢――祂的全能天主聖父，感謝讚頌祢，把麵餅分開，交給祂的門徒說:(稍微俯身)你們大家拿去吃:這就是我的身體，將為你們而犧牲。",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:1:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:2:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:3:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:4:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:5:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:6:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:7:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:bread:8:text"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖體，置於聖盤內，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "canon:bread:9:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "晚餐後， 祂同樣把這珍貴的杯，拿在祂神聖而可敬的手中，又感謝讚頌祢，交給祂的門徒說:(稍微俯身)你們大家拿去喝:這一杯就是我的血，新而永久的盟約之血，將為你們和眾人傾流，以赦免罪惡。你們要這樣做、來紀念我。",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:1:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:2:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:3:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:4:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:5:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:6:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:7:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:cup:8:text"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖爵，置於聖體布上，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "canon:cup:9:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "dividerBefore": "before-memorial-acclamation",
              "text_zh": "信德的奧蹟:",
              "__massEditorPairKeys": {
                "text_zh": "canon:mystery:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的來臨。",
              "__massEditorPairKeys": {
                "text_zh": "canon:mystery:1:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "",
              "__massEditorPairKeys": {
                "rubric_zh": "canon:mystery:2:rubric"
              }
            },
            {
              "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。",
              "__massEditorPairKeys": {
                "text_zh": "canon:mystery:3:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "主祭伸手念:",
              "__massEditorPairKeys": {
                "rubric_zh": "canon:mystery:4:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。",
              "__massEditorPairKeys": {
                "text_zh": "canon:mystery:5:text"
              },
              "sp_zh": "信友"
            },
            {
              "text_zh": "上主，因此我們作祢僕人的，和祢的全體神聖子民，紀念祢的聖子、我主基督神聖的苦難，和祂從死者中的復活，以及祂光榮的升天;我們從祢所賜的恩物中，把這純潔、神聖、無玷的犧牲，永恆生命之糧，和救恩之杯，奉獻於祢台前。",
              "__massEditorPairKeys": {
                "text_zh": "canon:anamnesis:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:anamnesis:1:text"
              }
            },
            {
              "text_zh": "求祢慈祥的垂視這些祭品，並欣然予以接受，就如祢曾接受了祢的義僕亞伯爾的祭品、我們的信仰之父亞巴郎的祭獻，和祢的大司祭默基瑟德所奉獻給祢的、聖潔的祭品，無玷的犧牲。",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:1:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:2:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:3:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:4:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:5:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:6:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:7:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:8:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supra_quae:9:text"
              }
            },
            {
              "text_zh": "全能的天主，我們墾切求祢命祢的聖天使，將這祭品呈獻到祢至高的祭台上，在祢神聖的尊威台前，使我們凡參與這祭獻的，領受了祢聖子的聖體聖血之後，",
              "__massEditorPairKeys": {
                "text_zh": "canon:supplices:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supplices:1:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supplices:2:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:supplices:3:text"
              }
            },
            {
              "text_zh": "得以充滿一切天恩和聖寵。",
              "__massEditorPairKeys": {
                "text_zh": "canon:supplices:4:text"
              }
            },
            {
              "text_zh": "(以上所求是靠我們的主基督。阿們。）",
              "__massEditorPairKeys": {
                "text_zh": "canon:supplices:5:text"
              }
            },
            {
              "rubric_zh": "",
              "__massEditorPairKeys": {
                "rubric_zh": "canon:supplices:6:rubric"
              }
            },
            {
              "text_zh": "上主，求祢也垂念我們的祖先和祢的僕婢 (某某)，他們保持著信德，先我們而去，如今正在安眠休息。",
              "__massEditorPairKeys": {
                "text_zh": "canon:departed:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": " 上主，我們求祢賞賜他們及所有安息於基督懷中的人，進入永福、光明和安寧的天鄉。",
              "__massEditorPairKeys": {
                "text_zh": "canon:departed:1:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:departed:2:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:departed:3:text"
              }
            },
            {
              "text_zh": " (以上所求是靠我們的主基督。阿們。）",
              "__massEditorPairKeys": {
                "text_zh": "canon:departed:4:text"
              }
            },
            {
              "text_zh": "至於祢的僕役、我們罪人， 依恃祢無限的仁慈，求祢惠賜我們加入祢的聖宗徒及殉道者的團體:就是若翰、德範、瑪迪、納博、( 納爵、力山、才林、伯鐸、芬莉、蓓蓓、佳德、璐琪、雅妮、采琪、德霞)以及祢的諸聖團體;求祢不要看我們的功過，但按祢的寬仁好施，恩准我們加入諸聖的行列。",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:1:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:2:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:3:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:4:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:5:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:6:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:7:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:8:text"
              }
            },
            {
              "text_zh": "以上所求，是靠我們的主基督。",
              "__massEditorPairKeys": {
                "text_zh": "canon:nobis_quoque:9:text"
              }
            },
            {
              "text_zh": "上主，祢藉著祂，不停的創造、聖化、滋生、降福這一切美好之物，而賜給我們。",
              "__massEditorPairKeys": {
                "text_zh": "canon:per_quem:0:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:per_quem:1:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:per_quem:2:text"
              }
            },
            {
              "text_zh": "",
              "__massEditorPairKeys": {
                "text_zh": "canon:per_quem:3:text"
              }
            }
          ],
          "2": [
            {
              "rubric_zh": "感恩經第二式",
              "__massEditorPairKeys": {
                "rubric_zh": "0:rubric"
              }
            },
            {
              "rubric_zh": "主祭伸手念:",
              "__massEditorPairKeys": {
                "rubric_zh": "1:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "上主，祢實在是神聖的，祢是一切聖德的根源。",
              "__massEditorPairKeys": {
                "text_zh": "2:text"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(合掌，對祭餅及聖爵劃十字)",
              "__massEditorPairKeys": {
                "rubric_zh": "3:rubric:segment:0"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "※",
              "__massEditorPairKeys": {
                "rubric_zh": "3:rubric:segment:1"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "因此我們懇求祢派遣聖神，聖化這些禮品，  使成為我們的主耶穌基督的聖體 ✠ 聖血。",
              "__massEditorPairKeys": {
                "text_zh": "3:text"
              }
            },
            {
              "rubric_zh": "成聖體",
              "__massEditorPairKeys": {
                "rubric_zh": "4:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "祂甘願捨身受難時， ",
              "__massEditorPairKeys": {
                "text_zh": "5:text:segment:0"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(雙手拿祭餅，略舉起)",
              "__massEditorPairKeys": {
                "rubric_zh": "5:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": " 拿起麵餅，感謝了，分開，交給祂的門徒說:(稍微俯身)你們大家拿去吃:這就是我的身體，將為你們而犧牲。",
              "__massEditorPairKeys": {
                "text_zh": "5:text:segment:1"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖體，置於聖盤內，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "6:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "成聖血",
              "__massEditorPairKeys": {
                "rubric_zh": "7:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "晚餐後，祂同樣拿起杯來， ",
              "__massEditorPairKeys": {
                "text_zh": "8:text:segment:0"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(雙手拿聖爵，略舉起)",
              "__massEditorPairKeys": {
                "rubric_zh": "8:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": " 又感謝了，交給祂的門徒說:你們大家拿去喝:這一杯就是我的血，新而永久的盟約之血，將為你們和眾人傾流，以赦免罪惡。",
              "__massEditorPairKeys": {
                "text_zh": "8:text:segment:1"
              }
            },
            {
              "text_zh": "你們要這樣做、來紀念我。",
              "__massEditorPairKeys": {
                "text_zh": "9:text"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖爵，置於聖體布上，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "10:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "祝聖後的歡呼(起立)",
              "__massEditorPairKeys": {
                "rubric_zh": "11:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "dividerBefore": "before-memorial-acclamation",
              "text_zh": "信德的奧蹟:",
              "__massEditorPairKeys": {
                "text_zh": "12:text"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "第一式",
              "__massEditorPairKeys": {
                "rubric_zh": "13:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的來臨。",
              "__massEditorPairKeys": {
                "text_zh": "14:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "第二式",
              "__massEditorPairKeys": {
                "rubric_zh": "15:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。",
              "__massEditorPairKeys": {
                "text_zh": "16:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "第三式",
              "__massEditorPairKeys": {
                "rubric_zh": "17:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。",
              "__massEditorPairKeys": {
                "text_zh": "18:text"
              },
              "sp_zh": "信友"
            },
            {
              "text_zh": "上主，因此我們紀念基督的聖死與復活，向祢奉獻生命之糧、救恩之杯，感謝祢使我們得在祢台前，侍奉祢。",
              "__massEditorPairKeys": {
                "text_zh": "19:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "我們懇求祢，使我們分享基督的聖體聖血，並因聖神合而為一。",
              "__massEditorPairKeys": {
                "text_zh": "20:text"
              }
            },
            {
              "text_zh": "上主，求祢垂念普世的教會，使祢的子民偕同我們的教宗方濟各、台北總教區的主教若翰，與所有主教，以及全體聖職人員、都在愛德中日趨完善。",
              "__massEditorPairKeys": {
                "text_zh": "21:text"
              }
            },
            {
              "rubric_zh": "(追思彌撒中可以加念此節)",
              "__massEditorPairKeys": {
                "rubric_zh": "22:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "求祢垂念祢的僕人 (某某)，祢(今天)從人世將他(她)召回。",
              "__massEditorPairKeys": {
                "text_zh": "23:text"
              }
            },
            {
              "text_zh": "他(她)既因聖洗和祢的聖子一樣的死亡，求祢也使他(她)和祢的聖子一樣的復活。",
              "__massEditorPairKeys": {
                "text_zh": "24:text"
              }
            },
            {
              "text_zh": "求祢也垂念懷著復活的希望而安息的兄弟姊妺;並求祢垂念我們的祖先和所有去世的人，使他們享見祢光輝的聖容。",
              "__massEditorPairKeys": {
                "text_zh": "25:text"
              }
            },
            {
              "text_zh": "求祢垂念我們眾人，使我們得與天主之母童貞榮福瑪利亞、諸聖宗徒，以及祢所喜愛的歷代聖人，共享永生;",
              "__massEditorPairKeys": {
                "text_zh": "26:text"
              }
            },
            {
              "rubric_zh": "(合掌)並使我們藉",
              "__massEditorPairKeys": {
                "rubric_zh": "27:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "著祢的聖子耶穌基督，讚美祢、顯揚祢。",
              "__massEditorPairKeys": {
                "text_zh": "28:text"
              }
            },
            {
              "rubric_zh": "聖三頌",
              "__massEditorPairKeys": {
                "rubric_zh": "29:rubric"
              }
            }
          ],
          "3": [
            {
              "rubric_zh": "感恩經第三式",
              "__massEditorPairKeys": {
                "rubric_zh": "0:rubric"
              }
            },
            {
              "rubric_zh": "主祭伸手念:",
              "__massEditorPairKeys": {
                "rubric_zh": "1:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "上主，祢實在是神聖的，祢所創造的萬物、理當讚美祢:因為祢藉著祢的聖子、我們的主耶穌基督，以聖神的德能，養育聖化萬物，又不斷為祢召集子民，好能時時處處，向祢呈上純潔的祭獻。",
              "__massEditorPairKeys": {
                "text_zh": "2:text"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "主祭合掌，覆手於祭品上:",
              "__massEditorPairKeys": {
                "rubric_zh": "3:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "上主，所以我們懇求祢，藉著聖神，聖化我們獻給祢的這些禮品，",
              "__massEditorPairKeys": {
                "text_zh": "4:text"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(合掌，在祭餅和聖爵上畫十字)使成為祢的聖子、我們的主耶穌基督",
              "__massEditorPairKeys": {
                "rubric_zh": "5:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "的聖體 ✠ 聖血，",
              "__massEditorPairKeys": {
                "text_zh": "6:text:segment:0"
              }
            },
            {
              "rubric_zh": "(合掌)",
              "__massEditorPairKeys": {
                "rubric_zh": "6:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "我們遵照祂的命令，舉行這項奧蹟。",
              "__massEditorPairKeys": {
                "text_zh": "6:text:segment:1"
              }
            },
            {
              "rubric_zh": "成聖體(清晰朗誦下列經文)",
              "__massEditorPairKeys": {
                "rubric_zh": "7:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "祂在被出賣的那個晚上， ",
              "__massEditorPairKeys": {
                "text_zh": "8:text:segment:0"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(雙手拿祭餅，略舉起)",
              "__massEditorPairKeys": {
                "rubric_zh": "8:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": " 拿起麵餅，感謝讚頌祢，把麵餅分開，交給祂的門徒說:(稍微俯身)你們大家拿去吃:這就是我的身體，將為你們而犧牲。",
              "__massEditorPairKeys": {
                "text_zh": "8:text:segment:1"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖體，再放回聖盤內，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "9:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "成聖血",
              "__massEditorPairKeys": {
                "rubric_zh": "10:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "晚餐後，祂同樣拿起杯來， ",
              "__massEditorPairKeys": {
                "text_zh": "11:text:segment:0"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(雙手拿聖爵，略舉起)",
              "__massEditorPairKeys": {
                "rubric_zh": "11:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": " 感謝讚頌祢，交給祂的門徒說:(稍微俯身)你們大家拿去喝:這一杯就是我的血，新而永久的盟約之血，將為你們和眾人傾流，以赦免罪惡。",
              "__massEditorPairKeys": {
                "text_zh": "11:text:segment:1"
              }
            },
            {
              "text_zh": "你們要這樣做、來紀念我。",
              "__massEditorPairKeys": {
                "text_zh": "12:text"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖爵，置於聖體布上，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "13:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "祝聖後的歡呼(起立)",
              "__massEditorPairKeys": {
                "rubric_zh": "14:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "dividerBefore": "before-memorial-acclamation",
              "text_zh": "信德的奧蹟:",
              "__massEditorPairKeys": {
                "text_zh": "15:text"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "第一式",
              "__massEditorPairKeys": {
                "rubric_zh": "16:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮地來臨。",
              "__massEditorPairKeys": {
                "text_zh": "17:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "第二式",
              "__massEditorPairKeys": {
                "rubric_zh": "18:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。",
              "__massEditorPairKeys": {
                "text_zh": "19:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "第三式",
              "__massEditorPairKeys": {
                "rubric_zh": "20:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。",
              "__massEditorPairKeys": {
                "text_zh": "21:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "主祭伸手念:",
              "__massEditorPairKeys": {
                "rubric_zh": "22:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "上主，因此我們紀念祢的聖子為拯救世人所受的苦難，和祂光榮的",
              "__massEditorPairKeys": {
                "text_zh": "23:text"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "復活、升天，並期待祂再度來臨，以感恩的心情，獻上這具有生命",
              "__massEditorPairKeys": {
                "rubric_zh": "24:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "的聖祭。",
              "__massEditorPairKeys": {
                "text_zh": "25:text"
              }
            },
            {
              "text_zh": "請垂顧祢教會的奉獻，並接受這贖罪的犧牲，求祢使我們藉祢聖子的聖體聖血得到滋養，並充滿祂的聖神，在基督內成為一心一體。",
              "__massEditorPairKeys": {
                "text_zh": "26:text"
              }
            },
            {
              "text_zh": "願聖神使我們成為祢永恆的祭品，得與祢簡選的人，首先與天主之母童貞榮福瑪利亞、祢的聖宗徒及光榮的殉道者",
              "__massEditorPairKeys": {
                "text_zh": "27:text"
              }
            },
            {
              "rubric_zh": "(和〔本日的聖人",
              "__massEditorPairKeys": {
                "rubric_zh": "28:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "或主保〕聖......)，以及全體聖人，共同繼承天國的產業;我們靠他",
              "__massEditorPairKeys": {
                "rubric_zh": "29:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "們的轉求，不斷的獲得助祐。",
              "__massEditorPairKeys": {
                "text_zh": "30:text"
              }
            },
            {
              "text_zh": "上主，但願這與祢修好之祭，有助於整個世界的和平與得救，並使旅途中的教會:我們的教宗、我們的主教、所有主教、聖職人員，以及祢所救贖的全體子民，在信德和愛德中堅定不移。",
              "__massEditorPairKeys": {
                "text_zh": "31:text"
              }
            },
            {
              "text_zh": "祢既願這大家庭侍立在祢台前，求祢也俯允全家的願望。",
              "__massEditorPairKeys": {
                "text_zh": "32:text"
              }
            },
            {
              "text_zh": "仁慈的聖父，求祢使散居各處的子女，和祢團聚。",
              "__massEditorPairKeys": {
                "text_zh": "33:text"
              }
            },
            {
              "text_zh": "追思彌撒可以念以下經文。",
              "__massEditorPairKeys": {
                "text_zh": "34:text"
              }
            },
            {
              "text_zh": "求祢垂念祢的僕人 (某)，祢(今天)從人世將他(她)召回。",
              "__massEditorPairKeys": {
                "text_zh": "35:text"
              }
            },
            {
              "text_zh": "他",
              "__massEditorPairKeys": {
                "text_zh": "36:text"
              }
            },
            {
              "rubric_zh": "(她)既因聖洗和祢的聖子一樣地死亡，求祢也使他(她)和祢的",
              "__massEditorPairKeys": {
                "rubric_zh": "37:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "聖子一樣的復活;將來基督使肉身復活的時候，我們卑微的肉軀，也能相似祂光榮的身體。",
              "__massEditorPairKeys": {
                "text_zh": "38:text"
              }
            },
            {
              "text_zh": "求祢也垂憐我們的祖先、已亡親友，和所有在祢寵愛中去世的人，恩准他們進入天國。",
              "__massEditorPairKeys": {
                "text_zh": "39:text"
              }
            },
            {
              "text_zh": "我們也希望將來在天國，永遠同他們共享祢的光榮:那時祢將擦乾我們的眼淚，因為我們要親眼看見祢，我們的天主，永遠相似祢，不停地讚美祢。",
              "__massEditorPairKeys": {
                "text_zh": "40:text"
              }
            },
            {
              "rubric_zh": "(合",
              "__massEditorPairKeys": {
                "rubric_zh": "41:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "掌) 以上所求是靠我們的主基督，因為祢藉著祂賜給世界一切美善。",
              "__massEditorPairKeys": {
                "text_zh": "42:text"
              }
            },
            {
              "text_zh": "求祢垂憐我們的祖先、已亡的親友，和所有在祢寵愛中去世的人，恩准他們進入天國。",
              "__massEditorPairKeys": {
                "text_zh": "43:text"
              }
            },
            {
              "text_zh": "我們也希望將來在天國永遠同他們共享祢的光榮。",
              "__massEditorPairKeys": {
                "text_zh": "44:text"
              }
            },
            {
              "rubric_zh": "(合掌)以上所求，是靠我們的主基督，因為祢藉著祂賜給世",
              "__massEditorPairKeys": {
                "rubric_zh": "45:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "界一切美善。",
              "__massEditorPairKeys": {
                "text_zh": "46:text"
              }
            },
            {
              "rubric_zh": "聖三頌",
              "__massEditorPairKeys": {
                "rubric_zh": "47:rubric"
              }
            },
            {
              "rubric_zh": "主祭一手持聖爵，一手將置有聖體的聖盤，一同舉起念:",
              "__massEditorPairKeys": {
                "rubric_zh": "48:rubric"
              }
            }
          ],
          "4": [
            {
              "rubric_zh": "感恩經第四式",
              "__massEditorPairKeys": {
                "rubric_zh": "0:rubric"
              }
            },
            {
              "rubric_zh": "頌謝詞",
              "__massEditorPairKeys": {
                "rubric_zh": "1:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "願主與你們同在。",
              "__massEditorPairKeys": {
                "text_zh": "2:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "也與你的心靈同在。",
              "__massEditorPairKeys": {
                "text_zh": "3:text"
              },
              "sp_zh": "信友"
            },
            {
              "text_zh": "請舉心向上。",
              "__massEditorPairKeys": {
                "text_zh": "4:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "我們全心歸向上主。",
              "__massEditorPairKeys": {
                "text_zh": "5:text"
              },
              "sp_zh": "信友"
            },
            {
              "text_zh": "請大家感謝主、我們的天主。",
              "__massEditorPairKeys": {
                "text_zh": "6:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "這是理所當然的。",
              "__massEditorPairKeys": {
                "text_zh": "7:text"
              },
              "sp_zh": "信友"
            },
            {
              "text_zh": "聖父，感謝祢、顯揚祢，實在是理所當然的:因為祢是唯一、生活、真實的天主，萬世以前祢已存在，而且永遠常存，祢居住在無法接近的光明中;祢也是唯一慈善的天主，又是生命之源:祢創造了一切，使萬物滿渥祢的恩澤，分享祢的光輝。",
              "__massEditorPairKeys": {
                "text_zh": "8:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "因此，無數的天使侍立在祢座前，瞻仰祢的容光，日夜侍奉祢，不停地頌揚祢。",
              "__massEditorPairKeys": {
                "text_zh": "9:text"
              }
            },
            {
              "text_zh": "我們隨同天使，並代表天下萬物，藉著我們的歌聲，歡躍稱揚祢的聖名，同聲歌頌:",
              "__massEditorPairKeys": {
                "text_zh": "10:text"
              }
            },
            {
              "text_zh": "聖、聖、聖、上主、萬有的天主，祢的光榮充滿天地。",
              "__massEditorPairKeys": {
                "text_zh": "11:text"
              },
              "sp_zh": "全體"
            },
            {
              "text_zh": "歡呼之聲，響徹雲霄。",
              "__massEditorPairKeys": {
                "text_zh": "12:text"
              }
            },
            {
              "text_zh": "奉上主名而來的，當受讚美。",
              "__massEditorPairKeys": {
                "text_zh": "13:text"
              }
            },
            {
              "text_zh": "歡呼之聲，響徹雲霄。",
              "__massEditorPairKeys": {
                "text_zh": "14:text"
              }
            },
            {
              "rubric_zh": "主祭伸手念:",
              "__massEditorPairKeys": {
                "rubric_zh": "15:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "聖父，我們頌揚祢，因為祢是偉大的，以大智大仁創造了萬物，按照祢的肖像造生了人類，使人管理世界，統馭萬物，只事奉祢，萬有的創造者。",
              "__massEditorPairKeys": {
                "text_zh": "16:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "人雖然違背了祢的命令，失去了祢的恩寵，祢並沒有棄置不顧，任其喪亡，反而大發慈悲，向所有的人伸出援助的手，使尋求祢的人都能找到祢。",
              "__massEditorPairKeys": {
                "text_zh": "17:text"
              }
            },
            {
              "text_zh": "祢多次與人訂立盟約，並藉先知教導人類，期待著救恩。",
              "__massEditorPairKeys": {
                "text_zh": "18:text"
              }
            },
            {
              "text_zh": "聖父，祢愛世人如此之深，時期一滿，祢就派遣祢的唯一聖子，作我們的救主:祂因聖神降孕，由童貞瑪利亞誕生，除了罪過，度著和我們一樣的生活。",
              "__massEditorPairKeys": {
                "text_zh": "19:text"
              }
            },
            {
              "text_zh": "祂給窮人傳布救恩的喜訊，向被奴役者宣告自由，為憂苦者帶來喜樂。",
              "__massEditorPairKeys": {
                "text_zh": "20:text"
              }
            },
            {
              "text_zh": "祂為完成祢的計畫，自我犧牲，又從死者中復活，摧毀了死亡，再造了生命。",
              "__massEditorPairKeys": {
                "text_zh": "21:text"
              }
            },
            {
              "text_zh": "祂為我們死而復活，是要我們不再為自己生活，卻要為祂而生活:因此，聖父，祂由祢那裡派遣了聖神，這是初次賜給信者的大恩，使聖神在人間完成祂的事業，聖化一切。",
              "__massEditorPairKeys": {
                "text_zh": "22:text"
              }
            },
            {
              "rubric_zh": "合掌，覆手於祭品上:",
              "__massEditorPairKeys": {
                "rubric_zh": "23:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "上主，所以我們懇求祢，派遣聖神聖化這些禮品， ",
              "__massEditorPairKeys": {
                "text_zh": "24:text:segment:0"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(合掌，對祭餅及聖爵畫十字)",
              "__massEditorPairKeys": {
                "rubric_zh": "24:rubric:segment:0"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "使成為我主耶穌基督的聖體 ✠ 聖血，",
              "__massEditorPairKeys": {
                "text_zh": "24:text:segment:1"
              }
            },
            {
              "rubric_zh": "(合掌)",
              "__massEditorPairKeys": {
                "rubric_zh": "24:rubric:segment:1"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "以舉行這項偉大的奧蹟，就是基督留給我們的永恆盟約。",
              "__massEditorPairKeys": {
                "text_zh": "24:text:segment:2"
              }
            },
            {
              "rubric_zh": "成聖體(清晰朗誦下列經文)",
              "__massEditorPairKeys": {
                "rubric_zh": "25:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "聖父，祢顯揚基督的時刻一到，祂又愛祂在世的弟子，愛到了極點，於是祂在與門徒共進晚餐的時候， ",
              "__massEditorPairKeys": {
                "text_zh": "26:text:segment:0"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(雙手拿祭餅，略舉起)",
              "__massEditorPairKeys": {
                "rubric_zh": "26:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": " 拿起麵餅，讚頌了，分開，交給祂的門徒說:(稍微俯身)你們大家拿去吃:這就是我的身體，將為你們而犧牲。",
              "__massEditorPairKeys": {
                "text_zh": "26:text:segment:1"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖體，置於聖盤內，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "27:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "成聖血",
              "__massEditorPairKeys": {
                "rubric_zh": "28:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "祂同樣拿起一杯葡萄酒， ",
              "__massEditorPairKeys": {
                "text_zh": "29:text:segment:0"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "(雙手拿聖爵，略舉起)",
              "__massEditorPairKeys": {
                "rubric_zh": "29:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": " 感謝了，交給祂的門徒說:(稍微俯身)你們大家拿去喝:這一杯就是我的血，新而永久的盟約之血，將為你們和眾人傾流，以赦免罪惡。",
              "__massEditorPairKeys": {
                "text_zh": "29:text:segment:1"
              }
            },
            {
              "text_zh": "你們要這樣做、來紀念我。",
              "__massEditorPairKeys": {
                "text_zh": "30:text"
              }
            },
            {
              "rubric_zh": "(雙手舉起聖爵，置於聖體布上，請安)",
              "__massEditorPairKeys": {
                "rubric_zh": "31:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "rubric_zh": "祝聖後的歡呼(起立)",
              "__massEditorPairKeys": {
                "rubric_zh": "32:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "dividerBefore": "before-memorial-acclamation",
              "text_zh": "信德的奧蹟:",
              "__massEditorPairKeys": {
                "text_zh": "33:text"
              },
              "sp_zh": "主祭"
            },
            {
              "rubric_zh": "第一式",
              "__massEditorPairKeys": {
                "rubric_zh": "34:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的來臨。",
              "__massEditorPairKeys": {
                "text_zh": "35:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "第二式",
              "__massEditorPairKeys": {
                "rubric_zh": "36:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。",
              "__massEditorPairKeys": {
                "text_zh": "37:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "第三式",
              "__massEditorPairKeys": {
                "rubric_zh": "38:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。",
              "__massEditorPairKeys": {
                "text_zh": "39:text"
              },
              "sp_zh": "信友"
            },
            {
              "rubric_zh": "主祭伸手:",
              "__massEditorPairKeys": {
                "rubric_zh": "40:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "上主，所以我們現在舉行救恩大典，追念基督的死亡與下降陰間，宣揚祂的復活與光榮的升天;我們期待著祂榮耀的降來，向祢獻上祂的聖體聖血，作為祢所歆饗的就是聖祭。",
              "__massEditorPairKeys": {
                "text_zh": "41:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "上主，求祢垂顧祢為教會準備的祭品，恩准所有分享同一個餅和同一杯酒的人，由聖神合為一體，在基督內成為生活的祭品，歌頌祢的光榮。",
              "__massEditorPairKeys": {
                "text_zh": "42:text"
              }
            },
            {
              "text_zh": "上主，現在我們向祢奉獻這聖祭，求祢垂念我們的教宗、我們的主教、所有主教、聖職人員，求獻彌撒的人，參禮的人，祢的全體子民，以及誠意尋求祢的人。",
              "__massEditorPairKeys": {
                "text_zh": "43:text"
              }
            },
            {
              "text_zh": "求祢也垂念安息於基督的信眾;並垂念我們的祖先和所有的亡者，他們的信德只有祢知道。",
              "__massEditorPairKeys": {
                "text_zh": "44:text"
              }
            },
            {
              "text_zh": "仁慈的父，求祢恩准我們作祢子女的，隨同天主之母童貞榮福瑪利亞，和祢的宗徒及聖人，共同繼承天國的產業，偕同由罪惡及死亡中解脫的萬物，",
              "__massEditorPairKeys": {
                "text_zh": "45:text"
              }
            },
            {
              "rubric_zh": "(合掌)藉著我們的主基督頌揚祢，祢藉著祂賜給世界一切美",
              "__massEditorPairKeys": {
                "rubric_zh": "46:rubric"
              },
              "rubricInset_zh": true
            },
            {
              "text_zh": "善。",
              "__massEditorPairKeys": {
                "text_zh": "47:text"
              }
            },
            {
              "rubric_zh": "聖三頌",
              "__massEditorPairKeys": {
                "rubric_zh": "48:rubric"
              }
            },
            {
              "rubric_zh": "主祭一手持聖爵，一手持置有聖體的聖盤，一同舉起:",
              "__massEditorPairKeys": {
                "rubric_zh": "49:rubric"
              }
            }
          ]
        },
        "amen": [
          {
            "text_zh": "全能的天主聖父，",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793693905405-176:text"
            },
            "sp_zh": "主祭"
          },
          {
            "text_zh": "一切崇敬和榮耀、",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793693910802-177:text"
            }
          },
          {
            "text_zh": "藉著基督，偕同基督，在基督內，",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793693921717-178:text"
            }
          },
          {
            "text_zh": "並聯合聖神，都歸於祢，直到永遠。",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793693926145-179:text"
            }
          },
          {
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "editor-1793693930231-180:text"
            },
            "sp_zh": "全體"
          }
        ],
        "formEndings": {
          "2": [
            {
              "text_zh": "全能的天主聖父，一切崇敬和榮耀、藉著基督，偕同基督，在基督內，並聯合聖神，都歸於祢，直到永遠。",
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "阿們。",
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友"
            }
          ],
          "3": [
            {
              "text_zh": "全能的天主聖父，一切崇敬和榮耀、藉著基督，偕同基督，在基督內，並聯合聖神，都歸於祢，直到永遠。",
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "阿們。",
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友"
            }
          ],
          "4": [
            {
              "text_zh": "全能的天主聖父，一切崇敬和榮耀、藉著基督，偕同基督，在基督內，並聯合聖神，都歸於祢，直到永遠。",
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭"
            },
            {
              "text_zh": "阿們。",
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友"
            }
          ]
        },
        "formFrames": {
          "1": {
            "sections": [
              "dialogue",
              "preface",
              "sanctus",
              "form",
              "ending"
            ]
          },
          "2": {
            "sections": [
              "dialogue",
              "preface",
              "sanctus",
              "form",
              "ending"
            ]
          },
          "3": {
            "sections": [
              "dialogue",
              "preface",
              "sanctus",
              "form",
              "ending"
            ]
          },
          "4": {
            "sections": [
              "dialogue",
              "form",
              "ending"
            ]
          }
        },
        "ordinarySourceLayoutVersion": 1
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "forms",
          "2"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "0:rubric"
            },
            "text_zh": "上主，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "sp_zh": "主祭",
            "text_zh": "祢實在是神聖的，祢是一切聖德的根源。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "text_zh": "因此我們懇求祢派遣聖神，聖化這些禮品，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794990994226-3:text"
            },
            "text_zh": "使成為我們的主耶穌基督的聖體✠聖血。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "5:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "祂甘願捨身受難時， "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "5:text:segment:1"
            },
            "text_zh": " 拿起麵餅，感謝了，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991029856-4:text"
            },
            "text_zh": "分開，交給祂的門徒說:(稍微俯身)你們大家拿去吃:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991038456-5:text"
            },
            "text_zh": "<B>這就是我的身體，</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991051851-6:text"
            },
            "text_zh": "<B>將為你們而犧牲。</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991060234-7:text"
            },
            "text_zh": ""
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "6:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "雙手舉起聖體，置於聖盤內，請安"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "晚餐後，祂同樣拿起杯來， "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text:segment:1"
            },
            "text_zh": "又感謝了，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991098828-8:text"
            },
            "text_zh": "交給祂的門徒說:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991102347-9:text"
            },
            "text_zh": "<B>這一杯就是我的血，</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991118322-10:text"
            },
            "text_zh": "<b>新而永久的盟約之血，</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991124376-11:text"
            },
            "text_zh": "<b>將為你們和眾人傾流，</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991130910-12:text"
            },
            "text_zh": "<b>以赦免罪惡。</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            },
            "text_zh": "<b>你們要這樣做、來紀念我。</b>"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "10:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "雙手舉起聖爵，置於聖體布上，請安"
          },
          {
            "dividerBefore": "before-memorial-acclamation",
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            },
            "sp_zh": "主祭",
            "text_zh": "信德的奧蹟:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "14:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "15:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或者:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "16:text"
            },
            "sp_zh": "",
            "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "17:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或者:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "18:text"
            },
            "sp_zh": "",
            "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "19:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，因此我們紀念基督的聖死與復活，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991249271-13:text"
            },
            "text_zh": "向祢奉獻生命之糧、救恩之杯，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991262725-14:text"
            },
            "text_zh": "感謝祢使我們得在祢台前，侍奉祢。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "20:text"
            },
            "text_zh": "我們懇求祢，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991281922-15:text"
            },
            "text_zh": "使我們分享基督的聖體聖血，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991286035-16:text"
            },
            "text_zh": "並因聖神合而為一。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "21:text"
            },
            "text_zh": "上主，求祢垂念普世的教會，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991306120-17:text"
            },
            "text_zh": ""
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991309881-18:text"
            },
            "text_zh": "使祢的子民偕同我們的教宗 [某某]、[教區名稱] 的主教 [某某]，與所有主教，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991415576-19:text"
            },
            "text_zh": "以及全體聖職人員、都在愛德中日趨完善。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "22:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "追思彌撒中可以加念此節"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "23:text"
            },
            "text_zh": "求祢垂念祢的僕人 [某某]，祢(今天)從人世將他(她)召回。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "24:text"
            },
            "text_zh": ""
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991623136-20:text"
            },
            "text_zh": "他(她)既因聖洗和祢的聖子一樣的死亡，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991628595-21:text"
            },
            "text_zh": "求祢也使他(她)和祢的聖子一樣的復活。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "25:text"
            },
            "rubric_zh": "為亡者祈禱結束後",
            "rubricInset_zh": true
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991638153-22:text"
            },
            "text_zh": "求祢也垂念懷著復活的希望而安息的兄弟姊妺;"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991648620-23:text"
            },
            "text_zh": "並求祢垂念我們的祖先和所有去世的人，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991652596-24:text"
            },
            "text_zh": "使他們享見祢光輝的聖容。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "26:text"
            },
            "text_zh": "求祢垂念我們眾人，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991659790-25:text"
            },
            "text_zh": "使我們得與天主之母童貞榮福瑪利亞、"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991671353-26:text"
            },
            "text_zh": ""
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991683029-27:text"
            },
            "text_zh": "諸聖宗徒，以及祢所喜愛的歷代聖人，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794991687881-28:text"
            },
            "text_zh": "共享永生;"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "28:text"
            },
            "text_zh": "著祢的聖子耶穌基督，"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "29:rubric"
            },
            "rubric_zh": "讚美祢、顯揚祢。"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "3.1 offertory",
        "relativePath": [
          "lines"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "rubric_zh": "0:rubric"
            },
            "rubric_zh": "若未唱奉獻詠，可誦唸此祈禱文。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "1:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "主祭雙手稍微舉起盛有餅的聖盤，<br>在祭台上方說："
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "text_zh": "上主，萬有的天主，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "text_zh": "祢賜給我們食糧，我們讚美祢；"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "text_zh": "我們將大地和人類勞苦的果實──麥麵餅，呈獻給祢，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "text_zh": "使成為我們的生命之糧。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "sp_zh": "信友",
            "text_zh": "願天主永受讚美。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "6:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "主祭雙手稍微舉高祭盤上的聖爵，<br>在祭台上方說："
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "6:text"
            },
            "text_zh": "上主，萬有的天主，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "7:text"
            },
            "text_zh": "祢賜給我們飲料，我們讚美祢；"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text"
            },
            "text_zh": "我們將葡萄樹和人類勞苦的果實──葡萄酒，呈獻給祢，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            },
            "text_zh": "使成為我們的精神飲料。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "10:text"
            },
            "sp_zh": "信友",
            "text_zh": "願天主永受讚美。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "editor-1793687436654-9:text"
            },
            "rubricInset_zh": true,
            "rubric_zh": "獻禮甘畢之後"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            },
            "sp_zh": "主祭",
            "text_zh": "各位兄弟姊妹："
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "13:text"
            },
            "text_zh": "請你們祈禱，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "14:text"
            },
            "text_zh": "望全能的天主聖父，收納我和你們共同奉獻的聖祭。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "15:text"
            },
            "sp_zh": "信友",
            "text_zh": "望上主從你的手中，收納這個聖祭，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "16:text"
            },
            "text_zh": "為讚美並光榮祂的聖名，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "17:text"
            },
            "text_zh": "也為我們和祂整個聖教會的益處。"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "forms",
          "1"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "至仁慈的聖父，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:1:text"
            },
            "text_zh": "我們仰賴祢的聖子、我們的主耶穌基督，  "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:2:text"
            },
            "text_zh": "懇求祢悅納  並降福 ✠ 這些聖潔無玷的犧牲; "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:3:text"
            },
            "text_zh": "我們將這些禮品呈獻給祢，首先是為祢的聖而公教會:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:4:text"
            },
            "text_zh": "求祢在全球各地賜她 平安與團結，保護她、治理她; "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:5:text"
            },
            "text_zh": "同時，也為祢的僕人我們的教宗 [某某]、"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:6:text"
            },
            "text_zh": "我們的主教 [某某]， 與所有主教，以及所有崇奉真道，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:te_igitur:7:text"
            },
            "text_zh": "忠於大公和宗徒信仰的人們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:living:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，求祢垂念祢的僕婢 [某某] 和所有參禮的人，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:living:1:text"
            },
            "text_zh": "他們的信德和虔誠，是祢所深知的。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:living:2:text"
            },
            "text_zh": "我們為他們，或他們為自己和親友，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:living:3:text"
            },
            "text_zh": "將這讚頌之祭奉獻給祢以"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:living:4:text"
            },
            "text_zh": "獲得他們自身的得救，和所希望的身心安全;"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:living:5:text"
            },
            "text_zh": "他們並向永生真實的天主――祢，呈獻自己的心願。"
          },
          {
            "type": "optionBlock",
            "optionKey": "roman_canon_season",
            "defaultOption": "ordinary",
            "showControl": true,
            "label": {
              "zh": "常年期"
            },
            "options": {
              "ordinary": {
                "label": {
                  "zh": "常年期"
                },
                "lines": [
                  {
                    "text_zh": "我們聯合整個教會，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "首先紀念我們的主耶穌基督天主之母\n\n",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:1:text"
                    }
                  },
                  {
                    "text_zh": "――終身童貞榮福瑪利亞，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:2:text"
                    }
                  },
                  {
                    "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:3:text"
                    }
                  },
                  {
                    "text_zh": "伯鐸和保祿、安德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:4:text"
                    }
                  },
                  {
                    "text_zh": "(雅格、若望、多默、雅格、斐理、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:5:text"
                    }
                  },
                  {
                    "text_zh": "祿茂、瑪竇、西滿和達德：",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:6:text"
                    }
                  },
                  {
                    "text_zh": "理諾、克來、克勉、思德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:7:text"
                    }
                  },
                  {
                    "text_zh": "高略、啟廉、樂倫、利叟、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:8:text"
                    }
                  },
                  {
                    "text_zh": "若望和保祿、高邁和達勉)，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:9:text"
                    }
                  },
                  {
                    "text_zh": "以及所有聖人;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:10:text"
                    }
                  },
                  {
                    "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:11:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:12:text"
                    }
                  }
                ]
              },
              "christmas": {
                "label": {
                  "zh": "聖誕"
                },
                "lines": [
                  {
                    "text_zh": "我們聯合整個教會，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "共同慶祝這至聖之(夜)日，因為無玷童貞榮福瑪利亞，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:1:text"
                    }
                  },
                  {
                    "text_zh": "給世界產生了救主;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:2:text"
                    }
                  },
                  {
                    "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:3:text"
                    }
                  },
                  {
                    "text_zh": "――終身童貞榮福瑪利亞，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:4:text"
                    }
                  },
                  {
                    "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:5:text"
                    }
                  },
                  {
                    "text_zh": "伯鐸和保祿、安德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:6:text"
                    }
                  },
                  {
                    "text_zh": "(雅格、若望、多默、雅格、斐理、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:7:text"
                    }
                  },
                  {
                    "text_zh": "祿茂、瑪竇、西滿和達德：",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:8:text"
                    }
                  },
                  {
                    "text_zh": "理諾、克來、克勉、思德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:9:text"
                    }
                  },
                  {
                    "text_zh": "高略、啟廉、樂倫、利叟、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:10:text"
                    }
                  },
                  {
                    "text_zh": "若望和保祿、高邁和達勉)，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:11:text"
                    }
                  },
                  {
                    "text_zh": "以及所有聖人;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:12:text"
                    }
                  },
                  {
                    "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:13:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:14:text"
                    }
                  }
                ]
              },
              "epiphany": {
                "label": {
                  "zh": "主顯節"
                },
                "lines": [
                  {
                    "text_zh": "我們聯合整個教會，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "共同慶祝這至聖之日，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:1:text"
                    }
                  },
                  {
                    "rubric_zh": "因為與祢永遠共享尊榮的、祢的唯一聖子，",
                    "__massEditorPairKeys": {
                      "rubric_zh": "canon:communicantes:2:rubric"
                    },
                    "rubricInset_zh": true
                  },
                  {
                    "text_zh": "以真實的肉體現身人間，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:3:text"
                    }
                  },
                  {
                    "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:4:text"
                    }
                  },
                  {
                    "text_zh": "――終身童貞榮福瑪利亞，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:5:text"
                    }
                  },
                  {
                    "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:6:text"
                    }
                  },
                  {
                    "text_zh": "伯鐸和保祿、安德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:7:text"
                    }
                  },
                  {
                    "text_zh": "(雅格、若望、多默、雅格、斐理、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:8:text"
                    }
                  },
                  {
                    "text_zh": "祿茂、瑪竇、西滿和達德：",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:9:text"
                    }
                  },
                  {
                    "text_zh": "理諾、克來、克勉、思德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:10:text"
                    }
                  },
                  {
                    "text_zh": "高略、啟廉、樂倫、利叟、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:11:text"
                    }
                  },
                  {
                    "text_zh": "若望和保祿、高邁和達勉)，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:12:text"
                    }
                  },
                  {
                    "text_zh": "以及所有聖人;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:13:text"
                    }
                  },
                  {
                    "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:14:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:15:text"
                    }
                  }
                ]
              },
              "easter": {
                "label": {
                  "zh": "復活"
                },
                "lines": [
                  {
                    "text_zh": "我們聯合整個教會，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "慶祝我們的主耶穌基督、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:1:text"
                    }
                  },
                  {
                    "text_zh": "肉身復活的至聖之(夜)日;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:2:text"
                    }
                  },
                  {
                    "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:3:text"
                    }
                  },
                  {
                    "text_zh": "――終身童貞榮福瑪利亞，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:4:text"
                    }
                  },
                  {
                    "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:5:text"
                    }
                  },
                  {
                    "text_zh": "伯鐸和保祿、安德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:6:text"
                    }
                  },
                  {
                    "text_zh": "(雅格、若望、多默、雅格、斐理、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:7:text"
                    }
                  },
                  {
                    "text_zh": "祿茂、瑪竇、西滿和達德：",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:8:text"
                    }
                  },
                  {
                    "text_zh": "理諾、克來、克勉、思德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:9:text"
                    }
                  },
                  {
                    "text_zh": "高略、啟廉、樂倫、利叟、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:10:text"
                    }
                  },
                  {
                    "text_zh": "若望和保祿、高邁和達勉)，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:11:text"
                    }
                  },
                  {
                    "text_zh": "以及所有聖人;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:12:text"
                    }
                  },
                  {
                    "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:13:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:14:text"
                    }
                  }
                ]
              },
              "ascension": {
                "label": {
                  "zh": "耶穌升天"
                },
                "lines": [
                  {
                    "text_zh": "我們聯合整個教會，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "慶祝這至聖之日，因為我們的主――祢的唯一聖子，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:1:text"
                    }
                  },
                  {
                    "text_zh": "使祂的天主性結合了我們軟弱的人性，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:2:text"
                    }
                  },
                  {
                    "text_zh": "而把它提升到祢光榮的右邊;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:3:text"
                    }
                  },
                  {
                    "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:4:text"
                    }
                  },
                  {
                    "text_zh": "――終身童貞榮福瑪利亞，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:5:text"
                    }
                  },
                  {
                    "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:6:text"
                    }
                  },
                  {
                    "text_zh": "伯鐸和保祿、安德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:7:text"
                    }
                  },
                  {
                    "text_zh": "(雅格、若望、多默、雅格、斐理、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:8:text"
                    }
                  },
                  {
                    "text_zh": "祿茂、瑪竇、西滿和達德：",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:9:text"
                    }
                  },
                  {
                    "text_zh": "理諾、克來、克勉、思德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:10:text"
                    }
                  },
                  {
                    "text_zh": "高略、啟廉、樂倫、利叟、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:11:text"
                    }
                  },
                  {
                    "text_zh": "若望和保祿、高邁和達勉)，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:12:text"
                    }
                  },
                  {
                    "text_zh": "以及所有聖人;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:13:text"
                    }
                  },
                  {
                    "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:14:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:15:text"
                    }
                  }
                ]
              },
              "pentecost": {
                "label": {
                  "zh": "聖神降臨"
                },
                "lines": [
                  {
                    "text_zh": "我們聯合整個教會，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "慶祝這五旬節至聖之日，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:1:text"
                    }
                  },
                  {
                    "text_zh": "因為聖神藉著無數的火舌顯現給宗徒們;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:2:text"
                    }
                  },
                  {
                    "text_zh": "我們首先紀念我們的主耶穌基督天主之母",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:3:text"
                    }
                  },
                  {
                    "text_zh": "――終身童貞榮福瑪利亞，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:4:text"
                    }
                  },
                  {
                    "text_zh": "並紀念聖母的淨配聖若瑟，及祢的聖宗徒和殉道者:",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:5:text"
                    }
                  },
                  {
                    "text_zh": "伯鐸和保祿、安德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:6:text"
                    }
                  },
                  {
                    "text_zh": "(雅格、若望、多默、雅格、斐理、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:7:text"
                    }
                  },
                  {
                    "text_zh": "祿茂、瑪竇、西滿和達德：",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:8:text"
                    }
                  },
                  {
                    "text_zh": "理諾、克來、克勉、思德、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:9:text"
                    }
                  },
                  {
                    "text_zh": "高略、啟廉、樂倫、利叟、",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:10:text"
                    }
                  },
                  {
                    "text_zh": "若望和保祿、高邁和達勉)，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:11:text"
                    }
                  },
                  {
                    "text_zh": "以及所有聖人;",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:12:text"
                    }
                  },
                  {
                    "text_zh": "求祢看他們的功勞和祈禱，在各種境遇中，護祐我們。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:13:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:communicantes:14:text"
                    }
                  }
                ]
              }
            },
            "pairKey": "canon:communicantes:choice"
          },
          {
            "type": "optionBlock",
            "optionKey": "roman_canon_season",
            "defaultOption": "ordinary",
            "showControl": false,
            "label": {
              "zh": "常年期"
            },
            "options": {
              "ordinary": {
                "label": {
                  "zh": "常年期"
                },
                "lines": [
                  {
                    "text_zh": "上主，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:1:text"
                    }
                  },
                  {
                    "text_zh": "使我們一生平安度日，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:2:text"
                    }
                  },
                  {
                    "text_zh": "脫免永罰，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:3:text"
                    }
                  },
                  {
                    "text_zh": "並得列入祢簡選的人群中。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:4:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:5:text"
                    }
                  }
                ]
              },
              "christmas": {
                "label": {
                  "zh": "聖誕"
                },
                "lines": [
                  {
                    "text_zh": "上主，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:1:text"
                    }
                  },
                  {
                    "text_zh": "使我們一生平安度日，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:2:text"
                    }
                  },
                  {
                    "text_zh": "脫免永罰，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:3:text"
                    }
                  },
                  {
                    "text_zh": "並得列入祢簡選的人群中。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:4:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:5:text"
                    }
                  }
                ]
              },
              "epiphany": {
                "label": {
                  "zh": "主顯節"
                },
                "lines": [
                  {
                    "text_zh": "上主，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:1:text"
                    }
                  },
                  {
                    "text_zh": "使我們一生平安度日，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:2:text"
                    }
                  },
                  {
                    "text_zh": "脫免永罰，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:3:text"
                    }
                  },
                  {
                    "text_zh": "並得列入祢簡選的人群中。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:4:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:5:text"
                    }
                  }
                ]
              },
              "easter": {
                "label": {
                  "zh": "復活"
                },
                "lines": [
                  {
                    "text_zh": "上主，我們懇求祢，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "悅納祢的僕人和祢全家所奉獻的這些禮品，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:1:text"
                    }
                  },
                  {
                    "text_zh": "我們特別為所有從水和聖神再生的人們奉獻，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:2:text"
                    }
                  },
                  {
                    "text_zh": "他們全部罪過已獲得赦免。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:3:text"
                    }
                  },
                  {
                    "text_zh": "求祢使我們一生平安度日",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:4:text"
                    }
                  },
                  {
                    "text_zh": "脫免永罰，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:5:text"
                    }
                  },
                  {
                    "text_zh": "並得列入祢簡選的人群中。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:6:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:7:text"
                    }
                  }
                ]
              },
              "ascension": {
                "label": {
                  "zh": "耶穌升天"
                },
                "lines": [
                  {
                    "text_zh": "上主，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:0:text"
                    },
                    "sp_zh": "主祭"
                  },
                  {
                    "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:1:text"
                    }
                  },
                  {
                    "text_zh": "使我們一生平安度日，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:2:text"
                    }
                  },
                  {
                    "text_zh": "脫免永罰，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:3:text"
                    }
                  },
                  {
                    "text_zh": "並得列入祢簡選的人群中。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:4:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:5:text"
                    }
                  }
                ]
              },
              "pentecost": {
                "label": {
                  "zh": "聖神降臨"
                },
                "lines": [
                  {
                    "text_zh": "上主，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:0:text"
                    }
                  },
                  {
                    "text_zh": "我們懇求祢悅納祢的僕人和祢全家所奉獻的這些禮品，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:1:text"
                    }
                  },
                  {
                    "text_zh": "使我們一生平安度日，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:2:text"
                    }
                  },
                  {
                    "text_zh": "脫免永罰，",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:3:text"
                    }
                  },
                  {
                    "text_zh": "並得列入祢簡選的人群中。",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:4:text"
                    }
                  },
                  {
                    "text_zh": "（以上所求，是靠我們的主基督。阿們。）",
                    "__massEditorPairKeys": {
                      "text_zh": "canon:hanc_igitur:5:text"
                    }
                  }
                ]
              }
            },
            "pairKey": "canon:hanc_igitur:choice"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:quam_oblationem:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "天主，我們懇求祢，聖化並接受這些禮品，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:quam_oblationem:1:text"
            },
            "text_zh": "使成為祢歆饗的完美祭獻:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:quam_oblationem:2:text"
            },
            "text_zh": "就是祢鍾愛之子――我們的主耶穌基督的聖體聖血。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "祂在受難的前夕，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:1:text"
            },
            "text_zh": "把麵餅拿在祂神聖而可敬的手中，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:2:text"
            },
            "text_zh": "舉目向天，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:3:text"
            },
            "text_zh": "仰望祢――祂的全能天主聖父，感謝讚頌祢，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:4:text"
            },
            "text_zh": "把麵餅分開，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:5:text"
            },
            "text_zh": "交給祂的門徒說:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:6:text"
            },
            "text_zh": "<b>你們大家拿去吃:</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:7:text"
            },
            "text_zh": "<b>這就是我的身體，</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:bread:8:text"
            },
            "text_zh": "<b>將為你們而犧牲。</b>"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "canon:bread:9:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "雙手舉起聖體，置於聖盤內，請安"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "晚餐後， 祂同樣把這珍貴的杯，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:1:text"
            },
            "text_zh": "拿在祂神聖而可敬的手中，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:2:text"
            },
            "text_zh": "又感謝讚頌祢，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:3:text"
            },
            "text_zh": "交給祂的門徒說:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:4:text"
            },
            "text_zh": "<b>你們大家拿去喝:</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:5:text"
            },
            "text_zh": "<b>這一杯就是我的血，新而永久的盟約之血，</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:6:text"
            },
            "text_zh": "<b>將為你們和眾人傾流，</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:7:text"
            },
            "text_zh": "<b>以赦免罪惡。</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:cup:8:text"
            },
            "text_zh": "<b>你們要這樣做、來紀念我。</b>"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "canon:cup:9:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "雙手舉起聖爵，置於聖體布上，請安"
          },
          {
            "dividerBefore": "before-memorial-acclamation",
            "__massEditorPairKeys": {
              "text_zh": "canon:mystery:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "信德的奧蹟:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:mystery:1:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "canon:mystery:2:rubric"
            },
            "rubric_zh": "或：",
            "rubricInset_zh": true
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:mystery:3:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "canon:mystery:4:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或："
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:mystery:5:text"
            },
            "sp_zh": "信友",
            "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:anamnesis:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，因此我們作祢僕人的，和祢的全體神聖子民，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:anamnesis:1:text"
            },
            "text_zh": "紀念祢的聖子、我主基督神聖的苦難，"
          },
          {
            "text_zh": "和祂從死者中的復活，以及祂光榮的升天;",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076538986-27:text"
            }
          },
          {
            "text_zh": "我們從祢所賜的恩物中，",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076635841-28:text"
            }
          },
          {
            "text_zh": "把這純潔、神聖、無玷的犧牲，",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076538487-26:text"
            }
          },
          {
            "text_zh": "永恆生命之糧，和救恩之杯，",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076538059-25:text"
            }
          },
          {
            "text_zh": "奉獻於祢台前。",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076653269-29:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:supra_quae:0:text"
            },
            "sp_zh": "",
            "text_zh": "求祢慈祥的垂視這些祭品，"
          },
          {
            "text_zh": "並欣然予以接受，就如祢曾接受了祢的義僕亞伯爾的祭品、",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076667520-30:text"
            }
          },
          {
            "text_zh": "我們的信仰之父亞巴郎的祭獻，",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076682468-32:text"
            }
          },
          {
            "text_zh": "和祢的大司祭默基瑟德所奉獻給祢的、",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076687462-33:text"
            }
          },
          {
            "text_zh": "聖潔的祭品，無玷的犧牲。",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795076712398-34:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:supplices:0:text"
            },
            "sp_zh": "",
            "text_zh": "全能的天主，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:supplices:1:text"
            },
            "text_zh": "我們墾切求祢命祢的聖天使，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:supplices:2:text"
            },
            "text_zh": "將這祭品呈獻到祢至高的祭台上，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:supplices:3:text"
            },
            "text_zh": "在祢神聖的尊威台前，使我們凡參與這祭獻的，領受了祢聖子的聖體聖血之後，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:supplices:4:text"
            },
            "text_zh": "得以充滿一切天恩和聖寵。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:supplices:5:text"
            },
            "text_zh": "（以上所求是靠我們的主基督。阿們。）"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:departed:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，求祢也垂念我們的祖先和祢的僕婢 [某某]，"
          },
          {
            "text_zh": "他們保持著信德，先我們而去，如今正在安眠休息。",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795078294761-35:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:departed:1:text"
            },
            "text_zh": "上主，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:departed:2:text"
            },
            "text_zh": "我們求祢賞賜他們及所有安息於基督懷中的人，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:departed:3:text"
            },
            "text_zh": "進入永福、光明和安寧的天鄉。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:departed:4:text"
            },
            "text_zh": "（以上所求是靠我們的主基督。阿們。）"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "至於祢的僕役、我們罪人，依恃祢無限的仁慈，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:1:text"
            },
            "text_zh": ""
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:2:text"
            },
            "text_zh": "求祢惠賜我們加入祢的聖宗徒及殉道者的團體:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:3:text"
            },
            "text_zh": "就是若翰、德範、瑪迪、納博、"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:4:text"
            },
            "text_zh": "（納爵、力山、才林、伯鐸、"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:5:text"
            },
            "text_zh": "芬莉、蓓蓓、佳德、璐琪、"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:6:text"
            },
            "text_zh": "雅妮、采琪、德霞）"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:7:text"
            },
            "text_zh": "以及祢的諸聖團體;"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:nobis_quoque:8:text"
            },
            "text_zh": "求祢不要看我們的功過，但按祢的寬仁好施，恩准我們加入諸聖的行列。"
          },
          {
            "text_zh": "以上所求，是靠我們的主基督。",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795078442151-36:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:per_quem:0:text"
            },
            "text_zh": "上主，祢藉著祂，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:per_quem:1:text"
            },
            "text_zh": "不停的創造、聖化、"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:per_quem:2:text"
            },
            "text_zh": "滋生、降福這一切美好之物，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "canon:per_quem:3:text"
            },
            "text_zh": "而賜給我們。"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "forms",
          "3"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，祢實在是神聖的，祢所創造的萬物、理當讚美祢:因為祢藉著祢的聖子、我們的主耶穌基督，以聖神的德能，養育聖化萬物，又不斷為祢召集子民，好能時時處處，向祢呈上純潔的祭獻。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "3:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "主祭合掌，覆手於祭品上:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，所以我們懇求祢，藉著聖神，聖化我們獻給祢的這些禮品，"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "5:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(合掌，在祭餅和聖爵上畫十字)使成為祢的聖子、我們的主耶穌基督"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "6:text:segment:0"
            },
            "text_zh": "的聖體 ✠ 聖血，"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "6:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(合掌)"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "6:text:segment:1"
            },
            "text_zh": "我們遵照祂的命令，舉行這項奧蹟。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "7:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "成聖體(清晰朗誦下列經文)"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "祂在被出賣的那個晚上， "
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "8:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(雙手拿祭餅，略舉起)"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text:segment:1"
            },
            "text_zh": " 拿起麵餅，感謝讚頌祢，把麵餅分開，交給祂的門徒說:(稍微俯身)你們大家拿去吃:這就是我的身體，將為你們而犧牲。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "9:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(雙手舉起聖體，再放回聖盤內，請安)"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "10:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "成聖血"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "11:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "晚餐後，祂同樣拿起杯來， "
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "11:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(雙手拿聖爵，略舉起)"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "11:text:segment:1"
            },
            "text_zh": " 感謝讚頌祢，交給祂的門徒說:(稍微俯身)你們大家拿去喝:這一杯就是我的血，新而永久的盟約之血，將為你們和眾人傾流，以赦免罪惡。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            },
            "text_zh": "你們要這樣做、來紀念我。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "13:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(雙手舉起聖爵，置於聖體布上，請安)"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "14:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "祝聖後的歡呼(起立)"
          },
          {
            "dividerBefore": "before-memorial-acclamation",
            "__massEditorPairKeys": {
              "text_zh": "15:text"
            },
            "sp_zh": "主祭",
            "text_zh": "信德的奧蹟:"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "16:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "第一式"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "17:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮地來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "18:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "第二式"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "19:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "20:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "第三式"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "21:text"
            },
            "sp_zh": "信友",
            "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "22:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "主祭伸手念:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "23:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，因此我們紀念祢的聖子為拯救世人所受的苦難，和祂光榮的"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "24:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "復活、升天，並期待祂再度來臨，以感恩的心情，獻上這具有生命"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "25:text"
            },
            "text_zh": "的聖祭。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "26:text"
            },
            "text_zh": "請垂顧祢教會的奉獻，並接受這贖罪的犧牲，求祢使我們藉祢聖子的聖體聖血得到滋養，並充滿祂的聖神，在基督內成為一心一體。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "27:text"
            },
            "text_zh": "願聖神使我們成為祢永恆的祭品，得與祢簡選的人，首先與天主之母童貞榮福瑪利亞、祢的聖宗徒及光榮的殉道者"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "28:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(和〔本日的聖人"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "29:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或主保〕聖......)，以及全體聖人，共同繼承天國的產業;我們靠他"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "30:text"
            },
            "text_zh": "們的轉求，不斷的獲得助祐。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "31:text"
            },
            "text_zh": "上主，但願這與祢修好之祭，有助於整個世界的和平與得救，並使旅途中的教會:我們的教宗、我們的主教、所有主教、聖職人員，以及祢所救贖的全體子民，在信德和愛德中堅定不移。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "32:text"
            },
            "text_zh": "祢既願這大家庭侍立在祢台前，求祢也俯允全家的願望。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "33:text"
            },
            "text_zh": "仁慈的聖父，求祢使散居各處的子女，和祢團聚。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "34:text"
            },
            "text_zh": "追思彌撒可以念以下經文。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "35:text"
            },
            "text_zh": "求祢垂念祢的僕人 (某)，祢(今天)從人世將他(她)召回。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "36:text"
            },
            "text_zh": "他"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "37:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(她)既因聖洗和祢的聖子一樣地死亡，求祢也使他(她)和祢的"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "38:text"
            },
            "text_zh": "聖子一樣的復活;將來基督使肉身復活的時候，我們卑微的肉軀，也能相似祂光榮的身體。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "39:text"
            },
            "text_zh": "求祢也垂憐我們的祖先、已亡親友，和所有在祢寵愛中去世的人，恩准他們進入天國。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "40:text"
            },
            "text_zh": "我們也希望將來在天國，永遠同他們共享祢的光榮:那時祢將擦乾我們的眼淚，因為我們要親眼看見祢，我們的天主，永遠相似祢，不停地讚美祢。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "41:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(合"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "42:text"
            },
            "text_zh": "掌) 以上所求是靠我們的主基督，因為祢藉著祂賜給世界一切美善。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "43:text"
            },
            "text_zh": "求祢垂憐我們的祖先、已亡的親友，和所有在祢寵愛中去世的人，恩准他們進入天國。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "44:text"
            },
            "text_zh": "我們也希望將來在天國永遠同他們共享祢的光榮。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "45:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(合掌)以上所求，是靠我們的主基督，因為祢藉著祂賜給世"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "46:text"
            },
            "text_zh": "界一切美善。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "47:rubric"
            },
            "rubric_zh": "聖三頌"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "48:rubric"
            },
            "rubric_zh": "主祭一手持聖爵，一手將置有聖體的聖盤，一同舉起念:"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "forms",
          "4"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text"
            },
            "sp_zh": "主祭",
            "text_zh": "聖父，感謝祢、顯揚祢，實在是理所當然的:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062723667-7:text"
            },
            "text_zh": "因為祢是唯一、生活、真實的天主，萬世以前祢已存在，而且永遠常存，祢居住在無法接近的光明中;"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            },
            "text_zh": "祢也是唯一慈善的天主，又是生命之源:祢創造了一切，使萬物滿渥祢的恩澤，分享祢的光輝。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "10:text"
            },
            "text_zh": "因此，無數的天使侍立在祢座前，瞻仰祢的容光，日夜侍奉祢，不停地頌揚祢。我們隨同天使，並代表天下萬物，藉著我們的歌聲，歡躍稱揚祢的聖名，同聲歌頌:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "11:text"
            },
            "sp_zh": "全體",
            "text_zh": "聖、聖、聖、"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062844808-8:text"
            },
            "text_zh": "上主、萬有的天主，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062852991-9:text"
            },
            "text_zh": "祢的光榮充滿天地。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            },
            "text_zh": "歡呼之聲，響徹雲霄。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "13:text"
            },
            "text_zh": "奉上主名而來的，當受讚美。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "14:text"
            },
            "text_zh": "歡呼之聲，響徹雲霄。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "16:text"
            },
            "sp_zh": "主祭",
            "text_zh": "聖父，我們頌揚祢，因為祢是偉大的，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062884731-10:text"
            },
            "text_zh": "以大智大仁創造了萬物，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "17:text"
            },
            "text_zh": "按照祢的肖像造生了人類，使人管理世界，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062912215-13:text"
            },
            "text_zh": "統馭萬物，只事奉祢，萬有的創造者。"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062911408-12:text"
            },
            "text_zh": "人雖然違背了祢的命令，失去了祢的恩寵，祢並沒有棄置不顧，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062910027-11:text"
            },
            "text_zh": "任其喪亡，反而大發慈悲，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062918523-14:text"
            },
            "text_zh": "向所有的人伸出援助的手，使尋求祢的人都能找到祢。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "18:text"
            },
            "text_zh": "祢多次與人訂立盟約，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795062921658-15:text"
            },
            "text_zh": "並藉先知教導人類，期待著救恩。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "19:text"
            },
            "text_zh": "聖父，祢愛世人如此之深，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063154352-17:text"
            },
            "text_zh": "時期一滿，祢就派遣祢的唯一聖子，作我們的救主:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063152451-16:text"
            },
            "text_zh": "祂因聖神降孕，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063179558-18:text"
            },
            "text_zh": "由童貞瑪利亞誕生，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063190498-19:text"
            },
            "text_zh": "除了罪過，度著和我們一樣的生活。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "20:text"
            },
            "text_zh": "祂給窮人傳布救恩的喜訊，向被奴役者宣告自由，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063202622-20:text"
            },
            "text_zh": "為憂苦者帶來喜樂。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "21:text"
            },
            "text_zh": "祂為完成祢的計畫，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063217342-21:text"
            },
            "text_zh": "自我犧牲，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063228582-22:text"
            },
            "text_zh": "又從死者中復活，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063234299-23:text"
            },
            "text_zh": "摧毀了死亡，再造了生命。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "22:text"
            },
            "text_zh": "祂為我們死而復活，是要我們不再為自己生活，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063250616-25:text"
            },
            "text_zh": "卻要為祂而生活:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795063248952-24:text"
            },
            "text_zh": "因此，聖父，祂由祢那裡派遣了聖神，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795064984866-26:text"
            },
            "text_zh": "這是初次賜給信者的大恩，使聖神在人間完成祂的事業，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795064992489-27:text"
            },
            "text_zh": "聖化一切。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "24:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，所以我們懇求祢，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065010347-28:text"
            },
            "text_zh": "派遣聖神聖化這些禮品， "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "24:text:segment:1"
            },
            "text_zh": "使成為我主耶穌基督的聖體 ✠ 聖血，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "24:text:segment:2"
            },
            "text_zh": "以舉行這項偉大的奧蹟，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065038474-29:text"
            },
            "text_zh": "就是基督留給我們的永恆盟約。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "26:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "聖父，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065069619-31:text"
            },
            "text_zh": "祢顯揚基督的時刻一到，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065067966-30:text"
            },
            "text_zh": "祂又愛祂在世的弟子，愛到了極點，於是祂在與門徒共進晚餐的時候， "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "26:text:segment:1"
            },
            "text_zh": "拿起麵餅，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065084892-34:text"
            },
            "text_zh": "讚頌了，分開，交給祂的門徒說:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065329794-40:text"
            },
            "text_zh": "<B>你們大家拿去吃:</B>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065084028-33:text"
            },
            "text_zh": "<B>這就是我的身體，</B>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065079206-32:text"
            },
            "text_zh": "<B>將為你們而犧牲。</B>"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "27:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "雙手舉起聖體，置於聖盤內，請安"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "29:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "祂同樣拿起一杯葡萄酒，感謝了，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "29:text:segment:1"
            },
            "text_zh": "交給祂的門徒說:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065154652-37:text"
            },
            "text_zh": "<B>你們大家拿去喝:</B>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065153401-36:text"
            },
            "text_zh": "<B>這一杯就是我的血，新而永久的盟約之血，</B>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065207068-38:text"
            },
            "text_zh": "<B>將為你們和眾人傾流，</B>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795065214965-39:text"
            },
            "text_zh": "<B>赦免罪惡。</B>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "30:text"
            },
            "text_zh": "<B>你們要這樣做、來紀念我。</B>"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "31:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "(雙手舉起聖爵，置於聖體布上，請安)"
          },
          {
            "dividerBefore": "before-memorial-acclamation",
            "__massEditorPairKeys": {
              "text_zh": "33:text"
            },
            "sp_zh": "主祭",
            "text_zh": "信德的奧蹟:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "35:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "36:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或："
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "37:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "38:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或："
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "39:text"
            },
            "sp_zh": "信友",
            "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "41:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，所以我們現在舉行救恩大典，追念基督的死亡與下降陰間，宣揚祂的復活與光榮的升天;我們期待著祂榮耀的降來，向祢獻上祂的聖體聖血，作為祢所歆饗的就是聖祭。"
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075752517-2:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075755746-3:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075751575-1:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075806326-9:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "42:text"
            },
            "text_zh": "上主，求祢垂顧祢為教會準備的祭品，恩准所有分享同一個餅和同一杯酒的人，由聖神合為一體，在基督內成為生活的祭品，歌頌祢的光榮。"
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075808166-10:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075809817-11:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075811384-12:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075813346-13:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "43:text"
            },
            "text_zh": "上主，現在我們向祢奉獻這聖祭，求祢垂念我們的教宗、我們的主教、所有主教、聖職人員，求獻彌撒的人，參禮的人，祢的全體子民，以及誠意尋求祢的人。"
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075761040-5:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075831381-14:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075760276-4:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075763414-7:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075762869-6:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075834687-15:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "44:text"
            },
            "text_zh": "求祢也垂念安息於基督的信眾;並垂念我們的祖先和所有的亡者，他們的信德只有祢知道。"
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075840314-16:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "45:text"
            },
            "text_zh": "仁慈的父，求祢恩准我們作祢子女的，隨同天主之母童貞榮福瑪利亞，和祢的宗徒及聖人，共同繼承天國的產業，偕同由罪惡及死亡中解脫的萬物，"
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075847522-20:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075847373-19:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075846997-18:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075846157-17:text"
            }
          },
          {
            "text_zh": "",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795075850592-23:text"
            }
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "46:rubric"
            },
            "text_zh": "藉著我們的主基督頌揚祢，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "47:text"
            },
            "text_zh": "祢藉著祂賜給世界一切美善。"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "3.6 lamb",
        "relativePath": [
          "lines"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "全體",
            "text_zh": "除免世罪的天主羔羊，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "text_zh": "求祢垂憐我們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "text_zh": "除免世罪的天主羔羊，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "text_zh": "求祢垂憐我們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "text_zh": "除免世罪的天主羔羊，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "text_zh": "求祢賜給我們平安。"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "3.7 communion_rite",
        "relativePath": [
          "lines"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "請看，天主的羔羊；"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "text_zh": "請看，除免世罪者。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "text_zh": "蒙召來赴聖宴的人是有福的。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "全體",
            "text_zh": "主，我當不起祢到我心裡來，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "text_zh": "只要祢說一句話，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "text_zh": "我的靈魂就會痊癒。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "6:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "信友前往恭領聖體。"
          },
          {
            "sp_zh": "主祭",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794990825576-1:text"
            },
            "text_zh": "基督的聖體（與聖血）。"
          },
          {
            "sp_zh": "信友",
            "__massEditorPairKeys": {
              "text_zh": "editor-1794990831668-2:text"
            },
            "text_zh": "阿們。"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "A",
          "lines"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            },
            "sp_zh": "主祭",
            "text_zh": "願主與你們同在。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            },
            "sp_zh": "信友",
            "text_zh": "也與你的心靈同在。"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "editor-1794992247053-32:text"
            },
            "rubricInset_zh": true,
            "rubric_zh": "請大家俯首，接受降福。"
          },
          {},
          {
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            },
            "sp_zh": "主祭",
            "text_zh": "願全能的天主，聖父、聖子 ✠、聖神，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "text_zh": "降福你們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            },
            "sp_zh": "信友",
            "text_zh": "阿們。"
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "B",
          "lines"
        ],
        "rows": [
          {
            "sp_zh": "主教",
            "text_zh": "願主與你們同在。",
            "__massEditorPairKeys": {
              "text_zh": "0:text"
            }
          },
          {
            "sp_zh": "信友",
            "text_zh": "也與你的心靈同在。",
            "__massEditorPairKeys": {
              "text_zh": "1:text"
            }
          },
          {
            "sp_zh": "主教",
            "text_zh": "願上主的聖名受頌揚。",
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            }
          },
          {
            "sp_zh": "信友",
            "text_zh": "從現在直到永遠。",
            "__massEditorPairKeys": {
              "text_zh": "3:text"
            }
          },
          {
            "sp_zh": "主教",
            "text_zh": "上主的聖名是我們的助佑。",
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            }
          },
          {
            "sp_zh": "信友",
            "text_zh": "因祂創造了天地。",
            "__massEditorPairKeys": {
              "text_zh": "5:text"
            }
          },
          {
            "rubric_zh": "請大家俯首，接受降福。",
            "sp_zh": "",
            "__massEditorPairKeys": {
              "rubric_zh": "editor-1795055557843-3:text"
            },
            "rubricInset_zh": true
          },
          {},
          {
            "sp_zh": "主教",
            "text_zh": "願全能的天主，聖父 ✠、聖子 ✠、聖神 ✠，",
            "__massEditorPairKeys": {
              "text_zh": "7:text"
            }
          },
          {
            "text_zh": "降福你們。",
            "__massEditorPairKeys": {
              "text_zh": "8:text"
            }
          },
          {
            "sp_zh": "信友",
            "text_zh": "阿們。",
            "__massEditorPairKeys": {
              "text_zh": "9:text"
            }
          }
        ]
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "formFrames"
        ],
        "rows": {
          "1": {
            "sections": [
              "dialogue",
              "preface",
              "sanctus",
              "form",
              "ending"
            ]
          },
          "2": {
            "sections": [
              "dialogue",
              "preface",
              "sanctus",
              "form",
              "amen"
            ]
          },
          "3": {
            "sections": [
              "dialogue",
              "preface",
              "sanctus",
              "form",
              "amen"
            ]
          },
          "4": {
            "sections": [
              "dialogue",
              "form",
              "amen"
            ]
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "formEndings"
        ],
        "rows": {}
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "people_lent_1_0"
        ],
        "rows": {
          "label": {
            "zh": "隆重祝福 - 四旬期第一主日"
          },
          "lines": [
            {
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭",
              "text_zh": "願主與你們同在。",
              "pairKey": "blessing:people_lent_1_0:greeting"
            },
            {
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友",
              "text_zh": "也與你的心靈同在。",
              "pairKey": "blessing:people_lent_1_0:greeting-response"
            },
            {
              "text_zh": "請大家俯首，接受天主的降福。",
              "sp_zh": "執事",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_1_0:invitation"
              },
              "pairKey": "blessing:people_lent_1_0:invitation"
            },
            {
              "rubric_zh": "主祭向會眾伸手。",
              "rubricInset_zh": true,
              "__massEditorPairKeys": {
                "rubric_zh": "blessing:people_lent_1_0:hands"
              },
              "pairKey": "blessing:people_lent_1_0:hands"
            },
            {
              "text_zh": "上主，我們懇求祢，豐厚地降福祢的子民；使他們的望德，在困難中得到增長；使他們的德行，在誘惑的磨練中，得到加強；並賞賜他們永遠的救恩。以上所求，是靠我們的主基督。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_1_0:petition:0"
              },
              "pairKey": "blessing:people_lent_1_0:petition:0"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_1_0:response:0"
              },
              "pairKey": "blessing:people_lent_1_0:response:0"
            },
            {
              "text_zh": "願全能天主，聖父、聖子 ✠、聖神的降福臨於你們，並永遠存留在你們當中。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_1_0:ending"
              },
              "pairKey": "blessing:people_lent_1_0:ending"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_1_0:amen"
              },
              "pairKey": "blessing:people_lent_1_0:amen"
            }
          ],
          "source": {
            "title": "《感恩祭典》・主教團禮儀委員會",
            "pdfPage": 1,
            "url": "https://sliturgy.catholic.org.tw/3A/3A1/3A-1-4.pdf"
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "people_lent_2_0"
        ],
        "rows": {
          "label": {
            "zh": "隆重祝福 - 四旬期第二主日"
          },
          "lines": [
            {
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭",
              "text_zh": "願主與你們同在。",
              "pairKey": "blessing:people_lent_2_0:greeting"
            },
            {
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友",
              "text_zh": "也與你的心靈同在。",
              "pairKey": "blessing:people_lent_2_0:greeting-response"
            },
            {
              "text_zh": "請大家俯首，接受天主的降福。",
              "sp_zh": "執事",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_2_0:invitation"
              },
              "pairKey": "blessing:people_lent_2_0:invitation"
            },
            {
              "rubric_zh": "主祭向會眾伸手。",
              "rubricInset_zh": true,
              "__massEditorPairKeys": {
                "rubric_zh": "blessing:people_lent_2_0:hands"
              },
              "pairKey": "blessing:people_lent_2_0:hands"
            },
            {
              "text_zh": "上主，求祢常常降福你的信眾，激勵他們遵從祢唯一聖子的福音；今生時常渴望祢聖子向宗徒所顯示的光榮，來日享見祂聖容的光輝。以上所求，是靠我們的主基督。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_2_0:petition:0"
              },
              "pairKey": "blessing:people_lent_2_0:petition:0"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_2_0:response:0"
              },
              "pairKey": "blessing:people_lent_2_0:response:0"
            },
            {
              "text_zh": "願全能天主，聖父、聖子 ✠、聖神的降福臨於你們，並永遠存留在你們當中。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_2_0:ending"
              },
              "pairKey": "blessing:people_lent_2_0:ending"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_2_0:amen"
              },
              "pairKey": "blessing:people_lent_2_0:amen"
            }
          ],
          "source": {
            "title": "《感恩祭典》・主教團禮儀委員會",
            "pdfPage": 2,
            "url": "https://sliturgy.catholic.org.tw/3A/3A1/3A-1-4.pdf"
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "people_lent_3_0"
        ],
        "rows": {
          "label": {
            "zh": "隆重祝福 - 四旬期第三主日"
          },
          "lines": [
            {
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭",
              "text_zh": "願主與你們同在。",
              "pairKey": "blessing:people_lent_3_0:greeting"
            },
            {
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友",
              "text_zh": "也與你的心靈同在。",
              "pairKey": "blessing:people_lent_3_0:greeting-response"
            },
            {
              "text_zh": "請大家俯首，接受天主的降福。",
              "sp_zh": "執事",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_3_0:invitation"
              },
              "pairKey": "blessing:people_lent_3_0:invitation"
            },
            {
              "rubric_zh": "主祭向會眾伸手。",
              "rubricInset_zh": true,
              "__massEditorPairKeys": {
                "rubric_zh": "blessing:people_lent_3_0:hands"
              },
              "pairKey": "blessing:people_lent_3_0:hands"
            },
            {
              "text_zh": "上主，我們懇求祢，時常引導祢信眾的心；恩賜他們常能存留在祢的愛內，並能兼愛近人，以滿全祢的所有誡命。以上所求，是靠我們的主基督。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_3_0:petition:0"
              },
              "pairKey": "blessing:people_lent_3_0:petition:0"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_3_0:response:0"
              },
              "pairKey": "blessing:people_lent_3_0:response:0"
            },
            {
              "text_zh": "願全能天主，聖父、聖子 ✠、聖神的降福臨於你們，並永遠存留在你們當中。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_3_0:ending"
              },
              "pairKey": "blessing:people_lent_3_0:ending"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_3_0:amen"
              },
              "pairKey": "blessing:people_lent_3_0:amen"
            }
          ],
          "source": {
            "title": "《感恩祭典》・主教團禮儀委員會",
            "pdfPage": 3,
            "url": "https://sliturgy.catholic.org.tw/3A/3A1/3A-1-4.pdf"
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "people_lent_4_0"
        ],
        "rows": {
          "label": {
            "zh": "隆重祝福 - 四旬期第四主日"
          },
          "lines": [
            {
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭",
              "text_zh": "願主與你們同在。",
              "pairKey": "blessing:people_lent_4_0:greeting"
            },
            {
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友",
              "text_zh": "也與你的心靈同在。",
              "pairKey": "blessing:people_lent_4_0:greeting-response"
            },
            {
              "text_zh": "請大家俯首，接受天主的降福。",
              "sp_zh": "執事",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_4_0:invitation"
              },
              "pairKey": "blessing:people_lent_4_0:invitation"
            },
            {
              "rubric_zh": "主祭向會眾伸手。",
              "rubricInset_zh": true,
              "__massEditorPairKeys": {
                "rubric_zh": "blessing:people_lent_4_0:hands"
              },
              "pairKey": "blessing:people_lent_4_0:hands"
            },
            {
              "text_zh": "上主，求祢保護向祢祈求的人；堅強軟弱的人；並以生命之光，光照那些走在黑暗中和死影下的人。祢既仁慈地拯救他們脫免一切邪惡，求祢也幫助他們邁向至善的境界。以上所求，是靠我們的主基督。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_4_0:petition:0"
              },
              "pairKey": "blessing:people_lent_4_0:petition:0"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_4_0:response:0"
              },
              "pairKey": "blessing:people_lent_4_0:response:0"
            },
            {
              "text_zh": "願全能天主，聖父、聖子 ✠、聖神的降福臨於你們，並永遠存留在你們當中。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_4_0:ending"
              },
              "pairKey": "blessing:people_lent_4_0:ending"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_4_0:amen"
              },
              "pairKey": "blessing:people_lent_4_0:amen"
            }
          ],
          "source": {
            "title": "《感恩祭典》・主教團禮儀委員會",
            "pdfPage": 4,
            "url": "https://sliturgy.catholic.org.tw/3A/3A1/3A-1-4.pdf"
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "people_lent_5_0"
        ],
        "rows": {
          "label": {
            "zh": "隆重祝福 - 四旬期第五主日"
          },
          "lines": [
            {
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭",
              "text_zh": "願主與你們同在。",
              "pairKey": "blessing:people_lent_5_0:greeting"
            },
            {
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友",
              "text_zh": "也與你的心靈同在。",
              "pairKey": "blessing:people_lent_5_0:greeting-response"
            },
            {
              "text_zh": "請大家俯首，接受天主的降福。",
              "sp_zh": "執事",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_5_0:invitation"
              },
              "pairKey": "blessing:people_lent_5_0:invitation"
            },
            {
              "rubric_zh": "主祭向會眾伸手。",
              "rubricInset_zh": true,
              "__massEditorPairKeys": {
                "rubric_zh": "blessing:people_lent_5_0:hands"
              },
              "pairKey": "blessing:people_lent_5_0:hands"
            },
            {
              "text_zh": "上主，祢的子民正期待祢的憐憫；求祢降福他們，俾能由祢手中，接受祢所啟發他們渴求的恩惠。以上所求，是靠我們的主基督。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_5_0:petition:0"
              },
              "pairKey": "blessing:people_lent_5_0:petition:0"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_5_0:response:0"
              },
              "pairKey": "blessing:people_lent_5_0:response:0"
            },
            {
              "text_zh": "願全能天主，聖父、聖子 ✠、聖神的降福臨於你們，並永遠存留在你們當中。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_5_0:ending"
              },
              "pairKey": "blessing:people_lent_5_0:ending"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_5_0:amen"
              },
              "pairKey": "blessing:people_lent_5_0:amen"
            }
          ],
          "source": {
            "title": "《感恩祭典》・主教團禮儀委員會",
            "pdfPage": 5,
            "url": "https://sliturgy.catholic.org.tw/3A/3A1/3A-1-4.pdf"
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "people_lent_6_0"
        ],
        "rows": {
          "label": {
            "zh": "隆重祝福 - 基督苦難（聖枝）主日"
          },
          "lines": [
            {
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭",
              "text_zh": "願主與你們同在。",
              "pairKey": "blessing:people_lent_6_0:greeting"
            },
            {
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友",
              "text_zh": "也與你的心靈同在。",
              "pairKey": "blessing:people_lent_6_0:greeting-response"
            },
            {
              "text_zh": "請大家俯首，接受天主的降福。",
              "sp_zh": "執事",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_6_0:invitation"
              },
              "pairKey": "blessing:people_lent_6_0:invitation"
            },
            {
              "rubric_zh": "主祭向會眾伸手。",
              "rubricInset_zh": true,
              "__massEditorPairKeys": {
                "rubric_zh": "blessing:people_lent_6_0:hands"
              },
              "pairKey": "blessing:people_lent_6_0:hands"
            },
            {
              "text_zh": "上主，我們懇求祢，垂顧這大家庭，因為我們的主耶穌基督曾為了她，毫不遲疑地把自己交於惡人手中，並接受了十字架苦刑。祂是天主，永生永王。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_6_0:petition:0"
              },
              "pairKey": "blessing:people_lent_6_0:petition:0"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_6_0:response:0"
              },
              "pairKey": "blessing:people_lent_6_0:response:0"
            },
            {
              "text_zh": "願全能的天主，聖父、聖子、聖神的降福臨於你們，並永遠存留在你們當中。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_6_0:ending"
              },
              "pairKey": "blessing:people_lent_6_0:ending"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:people_lent_6_0:amen"
              },
              "pairKey": "blessing:people_lent_6_0:amen"
            }
          ],
          "source": {
            "title": "《感恩祭典》・主教團禮儀委員會",
            "pdfPage": 4,
            "url": "https://sliturgy.catholic.org.tw/H1/H1_3-22.pdf"
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "4.2 blessing",
        "relativePath": [
          "variants",
          "solemn_easter_vigil"
        ],
        "rows": {
          "label": {
            "zh": "隆重降福 - 復活前夕與復活節"
          },
          "lines": [
            {
              "__massEditorPairKeys": {
                "text_zh": "0:text"
              },
              "sp_zh": "主祭",
              "text_zh": "願主與你們同在。",
              "pairKey": "blessing:solemn_easter_vigil:greeting"
            },
            {
              "__massEditorPairKeys": {
                "text_zh": "1:text"
              },
              "sp_zh": "信友",
              "text_zh": "也與你的心靈同在。",
              "pairKey": "blessing:solemn_easter_vigil:greeting-response"
            },
            {
              "text_zh": "願全能的天主，藉著今天逾越節的隆重典禮，降福你們，護祐你們脫離一切罪惡。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:petition:0"
              },
              "pairKey": "blessing:solemn_easter_vigil:petition:0"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:response:0"
              },
              "pairKey": "blessing:solemn_easter_vigil:response:0"
            },
            {
              "text_zh": "願天主因獨生子的復活，恩賜你們常生，永享真福。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:petition:1"
              },
              "pairKey": "blessing:solemn_easter_vigil:petition:1"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:response:1"
              },
              "pairKey": "blessing:solemn_easter_vigil:response:1"
            },
            {
              "text_zh": "你們歡欣慶祝了耶穌復活良辰，但願你們懷著愉快的心情，去參加祂天上永福的慶節。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:petition:2"
              },
              "pairKey": "blessing:solemn_easter_vigil:petition:2"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:response:2"
              },
              "pairKey": "blessing:solemn_easter_vigil:response:2"
            },
            {
              "text_zh": "願全能的天主，聖父、聖子 ✠、聖神，降福你們，並常與你們同在。",
              "sp_zh": "主祭",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:ending"
              },
              "pairKey": "blessing:solemn_easter_vigil:ending"
            },
            {
              "text_zh": "阿們。",
              "sp_zh": "信友",
              "__massEditorPairKeys": {
                "text_zh": "blessing:solemn_easter_vigil:amen"
              },
              "pairKey": "blessing:solemn_easter_vigil:amen"
            }
          ],
          "source": {
            "title": "《感恩祭典》・主教團禮儀委員會",
            "pdfPage": 10,
            "url": "https://sliturgy.catholic.org.tw/10/2025%E5%B9%B44%E6%9C%88/0419_6.pdf"
          }
        }
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "songs",
          "baptism_of_the_lord",
          "subtitle"
        ],
        "rows": {
          "zh": "約旦河畔的新洗禮"
        }
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "songs",
          "mary_magdalene",
          "subtitle"
        ],
        "rows": {
          "zh": "向使徒報喜的使徒"
        }
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "songs",
          "tw_high_priest",
          "subtitle"
        ],
        "rows": {
          "zh": "基督的司祭職與教會的聖職"
        }
      }
    },
    {
      "replace": {
        "entryId": "3.3 eucharist",
        "relativePath": [
          "forms",
          "3"
        ],
        "rows": [
          {
            "__massEditorPairKeys": {
              "text_zh": "2:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753660643-1:text"
            },
            "text_zh": "祢實在是神聖的，祢所創造的萬物、理當讚美祢:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753687443-3:text"
            },
            "text_zh": "因為祢藉著祢的聖子、"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753718337-6:text"
            },
            "text_zh": "我們的主耶穌基督，以聖神的德能，養育聖化萬物，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753717923-5:text"
            },
            "text_zh": "又不斷為祢召集子民，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753781289-7:text"
            },
            "text_zh": "好能時時處處，向祢呈上純潔的祭獻。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "4:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，所以我們懇求祢，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753794579-8:text"
            },
            "text_zh": "藉著聖神，聖化我們獻給祢的這些禮品，"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "5:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "使成為祢的聖子、我們的主耶穌基督的聖體 ✠ 聖血，"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "6:text:segment:1"
            },
            "text_zh": "我們遵照祂的命令，舉行這項奧蹟。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text:segment:0"
            },
            "sp_zh": "",
            "text_zh": "祂在被出賣的那個晚上， "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "8:text:segment:1"
            },
            "text_zh": " 拿起麵餅，感謝讚頌祢，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753863000-9:text"
            },
            "text_zh": "把麵餅分開，交給祂的門徒說:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753866015-10:text"
            },
            "text_zh": "<b>你們大家拿去吃:</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753897578-11:text"
            },
            "text_zh": "<b>這就是我的身體，</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753904727-12:text"
            },
            "text_zh": "<b>將為你們而犧牲。</b>"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "9:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "雙手舉起聖體，再放回聖盤內，請安"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "11:text:segment:0"
            },
            "sp_zh": "主祭",
            "text_zh": "晚餐後，祂同樣拿起杯來， "
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "11:text:segment:1"
            },
            "text_zh": "感謝讚頌祢，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753976895-13:text"
            },
            "text_zh": "交給祂的門徒說:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795753985436-14:text"
            },
            "text_zh": "<b>你們大家拿去喝:</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754003387-17:text"
            },
            "text_zh": "<b>這一杯就是我的血，新而永久的盟約之血，</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754003114-16:text"
            },
            "text_zh": "<b>將為你們和眾人傾流，</b>"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754014185-18:text"
            },
            "text_zh": "<b>以赦免罪惡。</b>"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "12:text"
            },
            "text_zh": "<b>你們要這樣做、來紀念我。</b>"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "13:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "雙手舉起聖爵，置於聖體布上，請安"
          },
          {
            "dividerBefore": "before-memorial-acclamation",
            "__massEditorPairKeys": {
              "text_zh": "15:text"
            },
            "sp_zh": "主祭",
            "text_zh": "信德的奧蹟:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "17:text"
            },
            "sp_zh": "信友",
            "text_zh": "基督，我們傳報祢的聖死，我們歌頌祢的復活，我們期待祢光榮地來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "18:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "19:text"
            },
            "sp_zh": "",
            "text_zh": "基督，我們每次吃這餅，飲這杯，就是傳報祢的聖死，期待祢光榮的來臨。"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "20:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "或:"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "21:text"
            },
            "sp_zh": "",
            "text_zh": "救世的恩主，祢藉著苦難及復活，恢復了我們的自由，求祢拯救我們。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "23:text"
            },
            "sp_zh": "主祭",
            "text_zh": "上主，因此我們紀念祢的聖子為拯救世人所受的苦難，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754128179-19:text"
            },
            "text_zh": "和祂光榮的復活、升天，並期待祂再度來臨，"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "24:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "以感恩的心情，獻上這具有生命的聖祭。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "26:text"
            },
            "text_zh": "請垂顧祢教會的奉獻，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754175535-20:text"
            },
            "text_zh": "並接受這贖罪的犧牲，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754182923-21:text"
            },
            "text_zh": ""
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754195799-22:text"
            },
            "text_zh": "求祢使我們藉祢聖子的聖體聖血得到滋養，並充滿祂的聖神，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754210879-23:text"
            },
            "text_zh": "在基督內成為一心一體。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "27:text"
            },
            "text_zh": "願聖神使我們成為祢永恆的祭品，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754227061-24:text"
            },
            "text_zh": "得與祢簡選的人，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754234022-25:text"
            },
            "text_zh": "首先與天主之母童貞榮福瑪利亞、"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754240474-26:text"
            },
            "text_zh": "祢的聖宗徒及光榮的殉道者"
          },
          {
            "__massEditorPairKeys": {
              "rubric_zh": "28:rubric"
            },
            "rubricInset_zh": true,
            "rubric_zh": "本日的聖人或主保"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "29:rubric"
            },
            "text_zh": "〔和聖......〕，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754280928-27:text"
            },
            "text_zh": "以及全體聖人，共同繼承天國的產業;"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "30:text"
            },
            "text_zh": "我們靠他們的轉求，不斷的獲得助祐。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "31:text"
            },
            "text_zh": "上主，但願這與祢修好之祭，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754326445-28:text"
            },
            "text_zh": "有助於整個世界的和平與得救，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754338137-29:text"
            },
            "text_zh": "並使旅途中的教會:"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754343769-30:text"
            },
            "text_zh": "我們的教宗 [某某]、"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754405818-31:text"
            },
            "text_zh": "我們的主教[某某]、所有主教、"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754414367-32:text"
            },
            "text_zh": "聖職人員，以及祢所救贖的全體子民，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754421564-33:text"
            },
            "text_zh": "在信德和愛德中堅定不移。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "32:text"
            },
            "text_zh": "祢既願這大家庭侍立在祢台前，求祢也俯允全家的願望。"
          },
          {
            "__massEditorPairKeys": {
              "text_zh": "33:text"
            },
            "text_zh": "仁慈的聖父，"
          },
          {
            "sp_zh": "",
            "__massEditorPairKeys": {
              "text_zh": "editor-1795754434263-34:text"
            },
            "text_zh": "求祢使散居各處的子女，和祢團聚。"
          },
          {
            "type": "optionBlock",
            "optionKey": "eucharist3_intercession",
            "defaultOption": "ordinary",
            "label": {
              "zh": "感恩經第三式轉求"
            },
            "options": {
              "ordinary": {
                "label": {
                  "zh": "一般彌撒"
                },
                "lines": [
                  {
                    "text_zh": "求祢垂憐我們的祖先、已亡的親友，"
                  },
                  {
                    "text_zh": "和所有在祢寵愛中去世的人，"
                  },
                  {
                    "text_zh": "恩准他們進入天國。"
                  },
                  {
                    "text_zh": "我們也希望將來在天國永遠同他們共享祢的光榮。"
                  },
                  {
                    "rubric_zh": "（合掌）",
                    "rubricInset_zh": true
                  },
                  {
                    "text_zh": "以上所求，"
                  },
                  {
                    "text_zh": "是靠我們的主基督，"
                  },
                  {
                    "text_zh": "因為祢藉著祂賜給世界一切美善。"
                  }
                ]
              },
              "funeral": {
                "label": {
                  "zh": "追思彌撒"
                },
                "splitByLanguage": true,
                "lines": [
                  {
                    "rubric_zh": "追思彌撒可以念以下經文。",
                    "__massEditorPairKeys": {
                      "rubric_zh": "editor-1795754743757-35:rubric"
                    }
                  },
                  {
                    "text_zh": "求祢垂念祢的僕人 [某某]，祢(今天)從人世將他(她)召回。",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756416852-47:text"
                    }
                  },
                  {
                    "text_zh": "他(她)既因聖洗和祢的聖子一樣地死亡，",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756416636-46:text"
                    }
                  },
                  {
                    "text_zh": "求祢也使他(她)和祢的聖子一樣的復活;",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756416476-45:text"
                    }
                  },
                  {
                    "text_zh": "將來基督使肉身復活的時候，",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756476386-51:text"
                    }
                  },
                  {
                    "text_zh": "我們卑微的肉軀，也能相似祂光榮的身體。",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756476214-50:text"
                    }
                  },
                  {
                    "text_zh": "求祢也垂憐我們的祖先、已亡親友，和所有在祢寵愛中去世的人，恩准他們進入天國。",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756476049-49:text"
                    }
                  },
                  {
                    "text_zh": "我們也希望將來在天國，",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756475499-48:text"
                    }
                  },
                  {
                    "text_zh": "永遠同他們共享祢的光榮:",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756416300-44:text"
                    }
                  },
                  {
                    "text_zh": "那時祢將擦乾我們的眼淚，",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756530300-54:text"
                    }
                  },
                  {
                    "text_zh": "因為我們要親眼看見祢，",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756530063-53:text"
                    }
                  },
                  {
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795754783483-37:text"
                    },
                    "text_zh": "我們的天主，"
                  },
                  {
                    "text_zh": "永遠相似祢，不停地讚美祢。",
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795756518606-52:text"
                    }
                  },
                  {
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795754804635-40:text"
                    },
                    "text_zh": "以上所求，是靠我們的主基督，"
                  },
                  {
                    "sp_zh": "",
                    "__massEditorPairKeys": {
                      "text_zh": "editor-1795754812901-41:text"
                    },
                    "text_zh": "因為祢藉著祂賜給世界一切美善。"
                  }
                ]
              }
            }
          }
        ]
      }
    }
  ];
  // MASS_DATA_EDITOR_OVERRIDES_END
  function applyOrdinaryEditorOverrides(target) {
    ordinaryEditorOverrides.forEach(override => {
      if (override.layout) {
        let row = target.find(item => item && item.id === override.layout.entryId);
        for (const part of override.layout.path) row = row && row[part];
        if (!row) throw new Error('Mass editor layout path is stale');
        if (override.value) row[override.layout.field] = JSON.parse(JSON.stringify(override.value));
        else delete row[override.layout.field];
        return;
      }
      if (override.replace) {
        const entry = target.find(item => item && item.id === override.replace.entryId);
        if (!entry) throw new Error('Mass editor replacement entry is missing');
        let parent = entry;
        const parts = override.replace.relativePath;
        for (let index = 0; index < parts.length - 1; index++) {
          const part = parts[index];
          if (parent[part] === undefined) parent[part] = typeof parts[index + 1] === 'number' ? [] : {};
          parent = parent[part];
        }
        parent[parts[parts.length - 1]] = JSON.parse(JSON.stringify(override.replace.rows));
        return;
      }
      if (override.create) {
        const entry = target.find(item => item && item.id === override.create.entryId);
        if (!entry) throw new Error(`Taiwan Mass editor entry is missing: ${override.create.entryId}`);
        let rows = entry;
        for (const part of override.create.relativePath) {
          if (rows[part] === undefined) rows[part] = part === 'lines' || part === 'content' ? [] : {};
          rows = rows[part];
        }
        if (!Array.isArray(rows)) throw new Error(`Taiwan Mass editor block is invalid: ${override.create.entryId}`);
        let row = rows.find(item => item && item.__massEditorPairKeys && item.__massEditorPairKeys[override.create.field] === override.create.rowKey);
        if (!row && rows[override.create.preferredIndex] && !Object.prototype.hasOwnProperty.call(rows[override.create.preferredIndex], override.create.field)) row = rows[override.create.preferredIndex];
        if (!row) { row = {}; rows.push(row); }
        row.__massEditorPairKeys = Object.assign({}, row.__massEditorPairKeys, { [override.create.field]: override.create.rowKey });
        row[override.create.field] = String(override.value ?? '');
        if (override.create.speakerField) row[override.create.speakerField] = String(override.speaker ?? '');
        return;
      }
      if (override.rename) {
        let row = target;
        for (const part of override.rename.rowPath) row = row && row[part];
        if (!row || typeof row !== 'object') throw new Error(`Taiwan Mass editor rename path is stale: ${JSON.stringify(override.rename.rowPath)}`);
        const fromField = override.rename.fromField;
        const toField = override.rename.toField;
        if (!Object.prototype.hasOwnProperty.call(row, fromField) && !Object.prototype.hasOwnProperty.call(row, toField)) throw new Error(`Taiwan Mass editor rename field is stale: ${fromField}`);
        if (fromField !== toField) delete row[fromField];
        row[toField] = String(override.value ?? '');
        const keys = Object.assign({}, row.__massEditorPairKeys);
        delete keys[fromField];
        keys[toField] = override.rename.rowKey;
        row.__massEditorPairKeys = keys;
        return;
      }
      if (override.path?.length === 1 && override.value && typeof override.value === 'object' && !Array.isArray(override.value)) {
        const entry = target[override.path[0]];
        if (!entry || entry.id !== override.value.id) throw new Error('Mass editor entry snapshot is stale');
        Object.keys(entry).forEach(key => { delete entry[key]; });
        Object.assign(entry, JSON.parse(JSON.stringify(override.value)));
        return;
      }
      const editPath = Array.isArray(override.path) ? override.path : [];
      let parent = target;
      for (const part of editPath.slice(0, -1)) parent = parent && parent[part];
      const field = editPath[editPath.length - 1];
      if (!parent || !Object.prototype.hasOwnProperty.call(parent, field)) {
        throw new Error(`Taiwan Mass editor override path is stale: ${JSON.stringify(editPath)}`);
      }
      parent[field] = String(override.value ?? '');
    });
    return target;
  }
  applyOrdinaryEditorOverrides(ordinary);
  function dailyPdfUrl(ymd) {
    const entries = dailyManifest[String(ymd || '')] || [];
    const selected = entries[0];
    return selected ? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(selected.id)}&export=download&confirm=t` : '';
  }
  global.countryMassData.TW = Object.freeze({
    schemaVersion: 2,
    jurisdiction: 'TW',
    jurisdictions: Object.freeze(['TW']),
    jurisdictionName: 'Taiwan',
    conferenceCalendar: '天主教會台灣地區主教團',
    ordinaryLanguage: 'ZH',
    ordinary: global.ordoMassStorage ? Object.freeze(ordinary.map(global.ordoMassStorage.canonicalMassEntry)) : ordinary,
    ordinaryEdition: '感恩祭常用經文及附錄二：感恩經第一式至第四式',
    ordinarySegmentation: Object.freeze({
      version: 'V27.7',
      basis: 'Korean ordinary phrase slots; CRBC wording/order retained',
      creedKeys: 'A: Apostles; B: Nicene',
      sourceLanguage: 'zh-Hant'
    }),
    ordinarySource: Object.freeze({
      authority: '天主教會台灣地區主教團禮儀委員會',
      url: OFFICIAL.ordinary,
      appendixUrl: OFFICIAL.eucharisticPrayers
    }),
    beta: false,
    source: Object.freeze({
      title: '天主教會台灣地區主教團禮儀委員會',
      url: OFFICIAL.commission,
      calendarUrl: OFFICIAL.dailyIndex
    }),
    dailyReadings: Object.freeze({
      provider: 'CRBC Sacred Liturgy Commission',
      calendar: 'Taiwan',
      translation: '思高聖經／台灣地區彌撒經文',
      parser: 'strict-traditional-chinese-daily-mass-pdf',
      url: dailyPdfUrl,
      manifest: dailyManifest,
      indexUrl: OFFICIAL.dailyIndex
    }),
    // CRBC daily PDFs specify the form; the prayer rows are maintained above.
    prefaceReferences: Object.freeze({
      "2025-11-30": {"1nLa6uleH7HwppYNbFYpKXuj2KgYq6ZVl":["advent_1"]},
      "2025-12-01": {"1ZkAy6phNL_ABcb6kq8uOxls20qQIg1k5":["advent_1"]},
      "2025-12-02": {"1Pis7f0SfQYfuH2sTx1t0IdbbktJ79P3X":["advent_1"]},
      "2025-12-03": {"1LL5kb7J2uVt7NVEmMpgD4F_pDqywZFTR":["pastors"]},
      "2025-12-04": {"1JBQ_tk7pBsqtEqdwFAMxisZWza_s_BI-":["advent_1"]},
      "2025-12-05": {"1CQwo0APz7LmFt7OXkWwmF4FapmeYLqxu":["advent_1"]},
      "2025-12-06": {"1Guwm4nE_GBL5XLVHj5ImELp-UqtBmpQS":["advent_1"]},
      "2025-12-07": {"1QFLrPPz4ph0zSkK3NwkZh5JaAqeR5GzB":["advent_1"]},
      "2025-12-08": {"1Kvs87vXUreTWYXHKYOtrtzBr2gYZdp05":["immaculate_conception"]},
      "2025-12-09": {"1BqRv6DxhMJtLTfJ-xV79wZsj_yTCceVi":["advent_1"]},
      "2025-12-10": {"1WPNqY5x6qUuJtNo3ISMear-piZIIqm-p":["advent_1"],"1yTy2Q3b1t04qxt6iE87u51g6n2CivQJO":["advent_1"]},
      "2025-12-11": {"1KgYQg-mf_vMttzaQVt6DZr6LdYx6SjUz":["advent_1"]},
      "2025-12-12": {"1Oqp8ZpQDo6_eaIh2A3bF94Cc4vJxmCiZ":["advent_1"]},
      "2025-12-13": {"14B2nHRo9OajiKrLlVUImlVGMfvf59UI4":["advent_1"]},
      "2025-12-14": {"1ir1rqSmsYAKDhUpd45ppBvlQ88LFuQWb":["advent_1"]},
      "2025-12-15": {"1rcFaY2SOKjnpv55oiuYcNeVi8Zz_Pwsp":["advent_1"]},
      "2025-12-16": {"1Elw_-nqhl1BD8Klsj7-PDWq-nhs2RHiY":["advent_1"]},
      "2025-12-17": {"1-BIpTqmOmn9_HZr-1mFwElOgph8rqd88":["advent_2"]},
      "2025-12-18": {"1o_LHqTTrqrQr2fCWRS-ZtNUCLQpUoAa4":["advent_2"]},
      "2025-12-19": {"1nrL1gnt3tdvUq0BUiYNt-kfbJZ-9SUjj":["advent_2"]},
      "2025-12-20": {"1x9TvddJLFEMICV-3GPVtkRG1512Kh4dC":["advent_2"]},
      "2025-12-21": {"1KdYxgdGt8tvNuXYKrsgexScZ1PaBFaZJ":["advent_2"]},
      "2025-12-22": {"1sMXetkc-U0nwV9ZhySDaMtVXq5C3kCBA":["advent_2"]},
      "2025-12-23": {"1HLMFhegCZ6ASJddlt1iqnfkrqNPh0IvR":["advent_2"]},
      "2025-12-24": {"1FdGy1vcGvyScg-uTU8Ku-ahJz-WnDAS9":["advent_2"],"1inBtEIWEU9eC35ToPbPpj-hJxA4xosys":["nativity_1"]},
      "2025-12-25": {"1nr3302X2uEOcfm02BYPuLtAi-DUf5qx4":["nativity_1"],"1ewZBLN3msVd0FnOdZQkU-OWItHBMP0NF":["nativity_1"],"1Zxp1Rfkvr8gkyimDi3AJRgvMW1uZLxN4":["nativity_1"]},
      "2025-12-26": {"1Xivvl4elw4p9vnux7RVFMQzb4GXmstWy":["nativity_1"]},
      "2025-12-27": {"1NDWvh8vo_2o5_5faZL1R5LTZ6zVQaAOz":["nativity_1"]},
      "2025-12-28": {"1Ov77uKPcuneFVA-POo6KLg5wAMQdjn1e":["nativity_1"]},
      "2025-12-29": {"1NmblkxC9yMBTjBE1H-_S03DjPdHd11Lf":["nativity_1"]},
      "2025-12-30": {"1bYhZtC57pNfvACmOalfC84fSUgEC7AOZ":["nativity_1"]},
      "2025-12-31": {"1bG6-Qj0Vu86dW4SrWTI7GlPlQzl-7LiV":["nativity_1"]},
      "2026-01-01": {"1sYdeNfFz6HBd7tWSlUPHV9sMduAW7XtK":["mary_1_0101"]},
      "2026-01-02": {"1mFS3hBNM5sN36vdbcJ8ZmVcXM-fzUDn-":["nativity_2"]},
      "2026-01-03": {"1Nvcob9jut1boC1J-fPlli_tEbxq-Ee6U":["nativity_1"],"1fMz9AAxGSkxCacq221r9FWCskb8F601i":["epiphany"]},
      "2026-01-04": {"1DXKHftWweiMgmwqvksDMGiV77WCYQ-gF":["epiphany"]},
      "2026-01-05": {"1GeUJ9O9wrjIqGFWtcmiKIT8O3AFbJqwn":["epiphany"]},
      "2026-01-06": {"10iRv8PZJcZOA0A5DY5UZ-uVzZSHYl8I4":["epiphany"]},
      "2026-01-07": {"1NGxqnwTGltd_muRONtsXPB3whdGJAYnD":["epiphany"]},
      "2026-01-08": {"1Tvf2txunx4fbwBk5Je2zopXk6yiWrgrg":["epiphany"]},
      "2026-01-09": {"1Ng3HREKPyCBwOF0clczWCVDAviZpZ7Yy":["epiphany"]},
      "2026-01-10": {"1C4CACjOmrhFPs8GqZT8_oducuishC1vH":["epiphany"]},
      "2026-01-11": {"1VbHa5sOFWNRrIFcV1ns2tF2Dji5J1W5x":["baptism_of_the_lord"]},
      "2026-01-12": {"1w-8m-he5i6UNQjk1x0qGgPbUc2Wy3Ntu":["common_1"]},
      "2026-01-13": {"1Xd9UMHxVLkMqAmAVT1mpcnt4mRrtSGyV":["common_2"]},
      "2026-01-14": {"1MzdUJh4inzt5KX44CHGjDcJ0qRob_8nv":["common_3"]},
      "2026-01-15": {"1-3Z_6Q5ebfvgUb_5t4XqumBcuGwb4nuF":["common_4"]},
      "2026-01-16": {"1fWPyNucOjD5hcVKH5kxdhvu_5jt9fkLm":["common_5"]},
      "2026-01-17": {"1CROyD6FtlQlBDxI7s2-UT6JvKsQrX8ge":["saints_1","virgins_and_religious"]},
      "2026-01-18": {"1koCqNXGYQwzVOOdcp8livZjXruowjDkB":["ordinary_1"]},
      "2026-01-19": {"1Gaizoko4T-pAEOEFAOmJTPpZ3jwdMbsB":["common_1"]},
      "2026-01-20": {"1817hapt0WfTx8cOJDydbUpR1uV0FsDwu":["common_2"]},
      "2026-01-21": {"1tjbVF2VIASd2ULhbM5R-YMWi3T_Eoy5Z":["martyrs","virgins_and_religious"]},
      "2026-01-22": {"1Oz-3rrVHvuSgeUzlHMJUAF8tbGv-eKY0":["common_4"]},
      "2026-01-23": {"1BHDsB0jkWKE4T_0ASWLJPKUZXn60sit-":["common_5"]},
      "2026-01-24": {"18IUmkA9zcme2jLP4QOqAUHlWJPxrgz3i":["pastors"]},
      "2026-01-25": {"1lWlxjY272I8JwWse4ckCa92lgwoy1rwA":["ordinary_8"]},
      "2026-01-26": {"1mI4hO0G4K6wiDspPJXmWDDvwAu_WTule":["pastors"]},
      "2026-01-27": {"1e-0aB-dI9-z7QdT-JvNxBk13OzGS0Vz0":["common_2"]},
      "2026-01-28": {"1jXHkEYL-WVgYhuGEOFzXB5JEoPSNOjUv":["pastors","saints_1"]},
      "2026-01-29": {"1eulWnVmDXjF2r0ne0Ffzub8soAsqHNOd":["common_4"]},
      "2026-01-30": {"1ws44SXfmgh5sSTqGedtptPhI29fcd9VK":["pastors"]},
      "2026-01-31": {"1rHwBbuNF_ydxiZDjNUtpEfCYRyJqyls0":["pastors"]},
      "2026-02-01": {"1Y7j0xx67aCykflDGuXPb5-OpdfwV9Snw":["ordinary_1"]},
      "2026-02-02": {"1b1qMtpqDDD49978sDJ5J-CEE03e0XIsY":["presentation_of_the_lord"]},
      "2026-02-03": {"1NnPMh2wJLkrleTop-PTAtUKBDw11SHrL":["common_2"]},
      "2026-02-04": {"1TivfDt2Kz4LsQECAJOLmmzrK1A7Iz40U":["common_3"]},
      "2026-02-05": {"1jDhniRmklzYng1Bewji10uxDXV0OamD5":["martyrs","virgins_and_religious"]},
      "2026-02-06": {"1Nos8DrZWDH_IPF7e1tzeo_AzP_X-nRRI":["martyrs"]},
      "2026-02-07": {"1YEjbWuxnG35UWzw_4qPvtx7ejYEdK75U":["common_6"]},
      "2026-02-08": {"1s1alYe4FMyji6_ATnAXs1b4aEMwcI1fP":["ordinary_1"]},
      "2026-02-09": {"1qYR29lj4n3syiMmAaZ796nRN36Y9aWAr":["common_1"]},
      "2026-02-10": {"1BOWipCafcbJaS-pWWnqVhNBzDy4qyZtV":["virgins_and_religious"]},
      "2026-02-11": {"1r-no8hrr6fSnrYju2QxVh2SL04i-NF1p":["common_3"],"14oq9siX3BNkBCq5PLM2dLUZ0usM6LFsj":["mary_2"]},
      "2026-02-12": {"1Vw_AQRn7WYg7mxt1yQPXn7oXGEq6Chwq":["common_4"]},
      "2026-02-13": {"17y5uSoSF70076y-Q2tMetIxkq7oAdE41":["common_5"]},
      "2026-02-14": {"1XdhT8-fYrVBzSEk7iep6fHw-cv22dB-a":["pastors","saints_1"]},
      "2026-02-15": {"11Smnf1Jwi2MUVW8kPkimKK2HbgcofqQ0":["ordinary_4"]},
      "2026-02-16": {"1pe89yO5LQqQnUEjzlmpYbSFGjPpt5SO-":["common_1"]},
      "2026-02-17": {"1m4yQx4GsrEOlMCVyU6vU2ZtWhkMbtoLh":["common_2"],"1eBbvyTy2QFTTt7bnHvdw0Z175KaG1ffE":["tw_lunar_new_year"]},
      "2026-02-18": {"1-hSnYDUJSZL-IMj74w42MjdYUeH5quuS":["lent_4"]},
      "2026-02-19": {"1irHoXK2SE-QOkJBK6lQX1KAYit4R77zu":["lent_4"]},
      "2026-02-20": {"1idPqriu6uSicTHi5APdwzGJZmM0zQ4Jo":["lent_3"]},
      "2026-02-21": {"1vGqG22GsyepUKqem0VJg0AjvXoNYGR49":["lent_3"]},
      "2026-02-22": {"10EN8Wr42F36tQKBEoOCnafJaZGMu2K3D":["lent_1st_sunday"]},
      "2026-02-23": {"1VdeO3OJfxmH8qQJkzFO3RZq9-tOI99N0":["lent_1"]},
      "2026-02-24": {"1dFlUqKHhTnrmo6gbzKgTWZv7x1gXPGuv":["lent_2"]},
      "2026-02-25": {"1T01HaK_I8cIZ_6lJwQOKH_twTuoI1O_a":["lent_3"]},
      "2026-02-26": {"1Af0Gq4rln24_czg4EM0fq45cxdXpHTGY":["lent_4"]},
      "2026-02-27": {"1qtrl9BZ_72xnNRnycdd17StQ_yVPn7eY":["lent_1"]},
      "2026-02-28": {"1o_zNY7xkit7-Jk3vrxStiIhTdYLkY2ta":["lent_2"]},
      "2026-03-01": {"1_QySnvTNcy_64rM6PHIE9hD4YgCuXPiW":["lent_2nd_sunday"]},
      "2026-03-02": {"1SzydbUfT_8QCsfSSXqJ8oRqhotOxIfWk":["lent_1"]},
      "2026-03-03": {"1zVy8OpxukHdSnixTyzlmwNZdID2U6Cqu":["lent_2"]},
      "2026-03-04": {"1UpOHCtEPU4mjAqK0s7s4R4aMVJWp33zH":["lent_3"]},
      "2026-03-05": {"1grDEQiS4pDDm1OhPgmbUEIwkzxhk0Z19":["lent_4"]},
      "2026-03-06": {"1D3Y_qxet5SdNuk0bxzEewIftA_56LykM":["lent_1"]},
      "2026-03-07": {"1km9XHa8lBQexf05ihEFbO0LFe6PWl7eB":["lent_2"]},
      "2026-03-08": {"1U8n3HGLSxalOabtwUDtTEXdznbEPR_s9":["lent_3rd_sunday"]},
      "2026-03-09": {"1kZF6HsjEHiEdeH_LwwmkI3E5xs6y-79c":["lent_1"]},
      "2026-03-10": {"147cwPDdBpN6UjQVFadWtssK5xmBbxDGL":["lent_2"]},
      "2026-03-11": {"1Oz65WE7J1ULtL4KoXM3SyUSGBsXy_ulO":["lent_3"]},
      "2026-03-12": {"1R8wPEQm9wsx8StDVsrJYVrL94NqXARlb":["lent_4"]},
      "2026-03-13": {"1H4kKabANFWh1Xdnukt3GnsKjZ6h2TSGY":["lent_1"]},
      "2026-03-14": {"1s2vBzVoEe_vQrhPfXUjELD-NcfUMvhd4":["lent_2"]},
      "2026-03-15": {"1TIxZJWs2PT2PV2lH6-SYiavUMq37uV2P":["lent_4th_sunday"]},
      "2026-03-16": {"1xHmPvfH-31RiW_xMZc5l-nfp13J0zFoC":["lent_1"]},
      "2026-03-17": {"11DARdmkoK68UUIBQVVvkJ4gROgRe2qiA":["lent_2"]},
      "2026-03-18": {"1qFZFiqrQCquJ6OZDjcY-TaWAbdpyPNOA":["lent_3"]},
      "2026-03-19": {"1seaIm4v2rYPpq38pijlvXPefQx9kp4Gb":["saint_joseph"]},
      "2026-03-20": {"1td-mcYP8FbdoCRYKvCoG0CmmU3MDrcNV":["lent_1"]},
      "2026-03-21": {"1CwhSpdzTbsUTFQFKmb0w4b3gFiSao_sA":["lent_2"]},
      "2026-03-22": {"1jDi2mrf656uo5kBAkoMwcDVmRF6dKFCj":["lent_5th_sunday"]},
      "2026-03-23": {"1u0D8ueqoU7jbbx5qioJCG4A5BGm9n-mF":["passion_1"]},
      "2026-03-24": {"12mrOrD1HrH7xJSEh0MTdduSDqdjceYP6":["passion_1"]},
      "2026-03-25": {"1FKCDXyxqZTkO8TGd8ahRql18bArEaSWY":["annunciation"]},
      "2026-03-26": {"1fM2lhZTAqa-O43KyacD4gRhJDNdeGWng":["passion_1"]},
      "2026-03-27": {"1bYyMX2zbYxDqAoRqFaPHiFinvVV_XjcL":["passion_1"]},
      "2026-03-28": {"1qXvyBcHgHxxxddmwH_uWdjuDc7Gw09Z_":["passion_1"]},
      "2026-03-29": {"1Anb22hg5QRlUFlTo5LudOjKgSbzPH8Wu":["palm_sunday"]},
      "2026-03-30": {"1eT0OBAr-BYLq9ypd0sZ9e_-Ig3kXLINR":["passion_2"]},
      "2026-03-31": {"1GQOEAEK578oUECW7TslPUQ5Hv0JL1ukE":["passion_2"]},
      "2026-04-01": {"14lp-80bw0cN_miSpi0O2JMQbi0VHIr9f":["passion_2"]},
      "2026-04-02": {"1L__kNsK8eUV1X9vbaCR-oGXShZ4FNKJG":["chrism_mass"],"159dEZuoo-KAnzoUL4pSjbAmcdomeFkPs":["eucharist_1"]},
      "2026-04-03": {"10-ZjNM7FIdWAvlpG7iEp_LmLnPk7s-YA":[]},
      "2026-04-04": {"1fNAywX6ioHMhfJRHn1yztVyqpW80riiD":["easter_1_night"]},
      "2026-04-05": {"14bTyxNwhK1NUhGYOsUx4aBoDPvzEFnS8":["easter_1_day"]},
      "2026-04-06": {"1CbNOnj6f0_ZkujT3-dH_ewGXyadCNB2g":["easter_1_day"]},
      "2026-04-07": {"1hdSiKtA9Ieh1PBv3GHbwIocbD0QEmIfG":["easter_1_day"]},
      "2026-04-08": {"1UgRs5WZVSYWAG8ogv48UmJ7Ag187LcYW":["easter_1_day"]},
      "2026-04-09": {"1vTEhAqyAktxGzCkd9njzWtCDiwENJPPJ":["easter_1_day"]},
      "2026-04-10": {"1jh110MvBF9uGKeVNKqemtpI6yfD1Cgei":["easter_1_day"]},
      "2026-04-11": {"1iPEoAulP1Vh-svek1JAXFrclDDUzwA81":["easter_1_day"]},
      "2026-04-12": {"1LlNw-wgTIFCDc3pVq0YYX_iYuuu1KNae":["easter_1_day"]},
      "2026-04-13": {"16vqMQcn2hK3IkTUjR3q_b2HUZ3pMDfNE":["easter_1_day"]},
      "2026-04-14": {"1yqFlYYq7eMoh0qzGCVXYZaTb7LOz1mcU":["easter_2"]},
      "2026-04-15": {"1b_7HWLT-xAnpOgXB-cf9nq4u0xLH511L":["easter_3"]},
      "2026-04-16": {"1khqKlrCjQTWrffb8uCpXpRvHFmrJ43_E":["easter_4"]},
      "2026-04-17": {"1ylXMCN2ib7vLs926ieXgaqgkZJ-uSJaI":["easter_5"]},
      "2026-04-18": {"1TW02wQcG3gMKwWjPIimUQHBiHNP3bJ9R":["easter_1_day"]},
      "2026-04-19": {"1oEtMRFlIoh4KPpdDatBMn8FYA75eKgsn":["easter_1_day"]},
      "2026-04-20": {"1bwj3wqb9mmLUqZlvLCmgO5qbvU4uF84e":["easter_1"]},
      "2026-04-21": {"1n_eV7QF8-Znaw8uFhwo46uBoKc1euLAf":["easter_2"]},
      "2026-04-22": {"1z6a1ruzAR3JcafNEAzSWg7XolwwBNw8a":["easter_3"]},
      "2026-04-23": {"1fPxirim3yL9D849JiiCSRAj4dob9eZfD":["easter_4"]},
      "2026-04-24": {"1BSkcxtVwL1YaJTSu_-z6css74Wn3uYKM":["easter_5"]},
      "2026-04-25": {"17YJOd4X7RrbZ5lvgmlMusSWUK2BytgoJ":["apostles_2"]},
      "2026-04-26": {"14yjd0o-w8xDv0pFFxXNiORKlXIgmBx_k":["easter_1_day"]},
      "2026-04-27": {"15aAJORVFfmtAr4V5vzFIfVSS-OpnmFT8":["easter_1"]},
      "2026-04-28": {"1h_Soeqjw6OcI9et33loS5eD62cGrWdXR":["easter_2"]},
      "2026-04-29": {"1VzCnn2rokJlMAla6tdxQ7PSjPqS-Raz-":["easter_3"]},
      "2026-04-30": {"1QcIabXrZtXWOOW8H5yWeG4R5sPQ3pLgU":["easter_4"]},
      "2026-05-01": {"1koPxyvQSOZZF5hGxcAcPs_KFOW7DUM0s":["easter_5"],"1R0l1yOJRXZFMhJTJIEx0q_X1X5BL18g0":["easter_5"]},
      "2026-05-02": {"1Tk1ZD5zW0OwOA1EmCTyL1h2kWsWiVyc7":["easter_1"]},
      "2026-05-03": {"1PZnPwDechdtRcJsBq8sTptc_TSxT2ZCd":["easter_1"]},
      "2026-05-04": {"1u4g9gOKASKVIpMwgVDSNFkFxOnsr0bTK":["easter_2"]},
      "2026-05-05": {"1Rgo1Oc9uNR6tJMw4KtSK7jKpnoCls5yg":["easter_2"]},
      "2026-05-06": {"1cpPVU0Hfih5qi7MJR1k9lvmSNgTYvHHp":["easter_3"]},
      "2026-05-07": {"15ONMPvDf7Nc0u8yxlbifHMMO03dYpaPi":["easter_4"]},
      "2026-05-08": {"1wqdBV1UNjWm1tj5uxLHBDLL6mjRSm5Pa":["easter_5"]},
      "2026-05-09": {"1unrRrDzWoX_EYjonCq_oUJnAIB5I9HAS":["mary_1_0509"]},
      "2026-05-10": {"1X_AdcefvnbwW8t4UD3gari7NYrZe4mFN":["easter_1"]},
      "2026-05-11": {"1Qb1ddAiqfTo1T2_eqpHbOlpSdD07UV13":["easter_1"]},
      "2026-05-12": {"1ityTBfgqAaWssn0hbgiO4j6Gciy8ufCJ":["easter_2"]},
      "2026-05-13": {"1Y20HBi4w7IOCwFVxGrJL2OSOqUMsOpdQ":["easter_3"],"19XX-mR74Dol0bCa_iBRA4chHbs0lFlEI":["easter_5"]},
      "2026-05-14": {"1ZViZh3VO_GvYkDHMYYB7G5QBjYMvBZs8":["apostles_1"]},
      "2026-05-15": {"1p4Zwr4dnDEGrRNFezt91k-YdRP7q7oBu":["easter_5"]},
      "2026-05-16": {"1pELP-DE3SZ6vLUXvZ1S3RZ9jOJXrpUsU":["easter_1"],"1a0uc0IM_lMSIpqW6fREY89JgbhSjxslC":["ascension_1"]},
      "2026-05-17": {"1f7t0MQTezkMVVY2QDVVSgo3jl8jrRlUg":["ascension_1"]},
      "2026-05-18": {"1YVhcNqPMHJCWcKW7rCnmSoBJ7mpFCS0M":["ascension_1"]},
      "2026-05-19": {"1I3FtovpkqciZL_A-EadIDgSyX41xmBuc":["ascension_2"]},
      "2026-05-20": {"1r5tT4VConesobjqhvnsVKkd58A5oFDVa":["ascension_1"]},
      "2026-05-21": {"11DnY62mAVHtTEvHvVnqhyLYtvHbblofh":["ascension_2"]},
      "2026-05-22": {"1XMGXuViZAzH6f1AkoJS2e_R6MI1xlQhc":["ascension_1"]},
      "2026-05-23": {"1s-P0hmZy5HbXGfZdABz4ETwJ9NeCn2gv":["ascension_2"],"1i5oAPBwrlLiYP4HqDwiEkqqqElUO7IyA":["pentecost"]},
      "2026-05-24": {"1muyEfhBP35xkt-TUWxg5tnLWTUUt6ucB":["pentecost"]},
      "2026-05-25": {"1wBehrgw7HBBPp0KOhw7xQZZoPzjsmGEB":["mary_mother_of_church"]},
      "2026-05-26": {"1X7WSMdCzahM8aNDtEh2NEuGOZVMqrqlj":["pastors"]},
      "2026-05-27": {"1R31f9Om9kBjAX8QP2z555oBhD83zoZUc":["common_3"]},
      "2026-05-28": {"1v3GL8rWtDAX80ameORleyaZbIQmiaXU5":["tw_high_priest"]},
      "2026-05-29": {"1RHrC4Tpt1Wvfokrcva9tZkRttt0i3Fjr":["common_5"]},
      "2026-05-30": {"18UEMTgjbTDE4w7HiQyoxRY_d3VoL0-3G":["common_6"]},
      "2026-05-31": {"16_X66oSk5HgkfbgvrP1F-kUzCFa_ZAi6":["holy_trinity"]},
      "2026-06-01": {"1bQKJrcC6wJ8gAsgn2v_D-bUxjPAYE643":["martyrs"]},
      "2026-06-02": {"1d2hsh1bhodTfHD0lDixDOG_XUWLjDCRb":["common_2"]},
      "2026-06-03": {"1NAyeS8mOUwu6WCKmFc-Oilv4ZWOuH3Qv":["martyrs"]},
      "2026-06-04": {"1isf-Sga08v30kZs9bfyjFa24EHSa52GQ":["common_4"]},
      "2026-06-05": {"1_bvE7ODfRPDtqgzPMybdZwt01I1enaoi":["martyrs","pastors"]},
      "2026-06-06": {"13Riqm-Shq5th5WcdpVyz44nD8KJIjzhs":["common_6"]},
      "2026-06-07": {"182Cu7s5l4YmQ2y2gNAnX7tVyo7fkCB09":["eucharist_1"]},
      "2026-06-08": {"1HwsaKmJnSObNI4mjHKhGc7iAe4LkZ_dG":["common_1"]},
      "2026-06-09": {"1qZNgTW6pB3-qAR_84GY4wNjoCbBff8tQ":["common_2"]},
      "2026-06-10": {"1WXoAVTemQXb5x0PV3YCUxKflAr2OL2vY":["common_3"]},
      "2026-06-11": {"1fg1pOlzPfKUPemgpQS-bFT9XCy8SbpPk":["apostles_2"]},
      "2026-06-12": {"1Rh1d9a3xGGP-MUvPgyFBhWLsCRVj1gM2":["sacred_heart"]},
      "2026-06-13": {"12tZBJq9HGnKZQbb7gaHcUUH0SCtmEw2b":["mary_1"]},
      "2026-06-14": {"1NIQii1gmEQnFPa4fYoN_2nRKdTjSFRRI":["ordinary_8"]},
      "2026-06-15": {"1KDXiFje1zxgJFQ27G-KgkMyu7BlM0gap":["common_1"]},
      "2026-06-16": {"1h3WhH5Fr_lxA6zlg29vJjvSO05SAGJvZ":["common_2"]},
      "2026-06-17": {"1rwkXlsCheR8vv9JHhkbduAWtAd9TFAWs":["common_3"]},
      "2026-06-18": {"1pPRaNRlzqpzBNKcjz4xKS3eMVyoJ48AY":["common_4"]},
      "2026-06-19": {"17-cLlwvRPfjfZPV-5LFYvt07XXUpytjn":["common_5"]},
      "2026-06-20": {"1Ht2zzlzreb5xxA_N7XPlThfXVfDjX58C":["common_6"]},
      "2026-06-21": {"1czrMPUvmpcdaDxJuN9EG7hiTDys7hbC6":["ordinary_5"]},
      "2026-06-22": {"1FjxM9MV0DmUjhjh9EF9XbDJTqiyZ077t":["common_1"]},
      "2026-06-23": {"1MJyVUG8At9sh1_6nc17x2ZxU3Jl86NwP":["common_2"],"13ldO22I7QVbJXUHKiNbmsOdCZPz0cCxU":["john_the_baptist"]},
      "2026-06-24": {"1xOFpp-i_ev8PVCJCgQC29g0J6tXC_Nsy":["john_the_baptist"]},
      "2026-06-25": {"1hLvVhFGejMCNXQZ1YkPWXmu1mGEAH7OS":["common_4"]},
      "2026-06-26": {"1MPfMBM4tWTyVpfV-X78t7VS4Zpqa_9jQ":["common_5"]},
      "2026-06-27": {"1lHC1BvpGJI8HE_VDHV31sTbwXTb1mA4K":["common_6"]},
      "2026-06-28": {"16LNcSe1gjws59e9qVK9b4wk-aY4oulKB":["ordinary_1"],"1u4kKy9fkadn6ZVdmNP371-kNubO9gsLc":["peter_and_paul"]},
      "2026-06-29": {"1ZXK7wUoFIxiOVZ4KzV9F-WiXe9z4-mHH":["peter_and_paul"]},
      "2026-06-30": {"1j3upOMApkvH3_fqcR_6xeaUNZ1-A1KJE":["common_2"]},
      "2026-07-01": {"1nzfpCBOXlgRobaIj8uIYgix1JXjhrknF":["common_3"]},
      "2026-07-02": {"1KZ6QGgYf0vAdDb6sRFCP5drRem6vDwBW":["common_4"]},
      "2026-07-03": {"1GxyBMkFdKunSf0y1BeHQS6G2dY22Md0Y":["apostles_1"]},
      "2026-07-04": {"1LhkxqJml1H_pjVXgetMmYT9ahSB8If4m":["common_6"]},
      "2026-07-05": {"1d4togcoS4Mwil1FF7yLNwIQdoHZg6TSq":["ordinary_1"]},
      "2026-07-06": {"1lsj8A2C8JUkskV6TEI5R5Os9DO01veea":["common_1"]},
      "2026-07-07": {"1zWnk6WqJnVd8iNPDm7YI_1J5xEDrGSad":["common_2"]},
      "2026-07-08": {"1_k-z_RYuu6ugNtkUuzxsAEbjQF_ZMDZ4":["common_3"]},
      "2026-07-09": {"1saFfeyqa7ZUwh96GZ5q9V932K66YwbQk":["martyrs"]},
      "2026-07-10": {"1-lzt_7U9KN6O9z8KskBER25NYEsooufL":["common_5"]},
      "2026-07-11": {"1PC2KHOfMHflNYMYF35Fxo1m9nvBUEcnc":["virgins_and_religious"]},
      "2026-07-12": {"1PPNBW2CdHuToLIOnpPBucRxdrZbIpv7H":["ordinary_2"]},
      "2026-07-13": {"154n8r-CYK9QGoDjeNj0PHekXbCGURNnA":["common_1"]},
      "2026-07-14": {"15jL0yYeWEJfImSkbpEmw7YMBSnwxOQ-S":["common_2"]},
      "2026-07-15": {"15iYxZN6VTsUNlbbHdkEaJabpJWqL0Xls":["pastors"]},
      "2026-07-16": {"1oH5dCuk8a1TV5KqSXpLninCevmUacY7c":["common_4"],"1dUB3SKetkHA8eNjrgTc2MuA3tLeQ9O8B":["mary_1_0716"]},
      "2026-07-17": {"1wzJIis8cM-HD-7ecxRNIWt31fB4loS_3":["common_5"]},
      "2026-07-18": {"1masBYCCzbhTO0pFxOuGOMBbc1AuY9PBd":["common_6"]},
      "2026-07-19": {"1TvTK5jxDAa1wLLOlNgFe81GIPvfru7xw":["ordinary_4"]},
      "2026-07-20": {"1RrWc81LTjbxzzFA26DctXed2YVcCRHTg":["common_1"]},
      "2026-07-21": {"13A9VyPCwL-nycxAnZ-_7623ybCSk6stu":["common_2"]},
      "2026-07-22": {"1UgsfARCHQgytT0uhvK6MmSwk8ysuoCz2":["mary_magdalene"]},
      "2026-07-23": {"1Fe6mVCrEg-GqYNZLpYq0ZQiNxpV0qfu4":["common_4"]},
      "2026-07-24": {"1Ddx0hf4jjoDyNsKXG1hyIFjlxSmFp3P-":["common_5"]},
      "2026-07-25": {"1ruTaZnlHXfwYjt42hDWPy1ShSRxW7J0x":["apostles_1"]},
      "2026-07-26": {"1PPLpoM_dXqMuT9212qLeCycBN2C_zkhf":["ordinary_6"]},
      "2026-07-27": {"1WHuwgeJctY2Lh0knzcB9rbncZURgCAO5":["common_1"]},
      "2026-07-28": {"15AJ-eQOvECwb5xIxtMNhWGrWtLm8NgzK":["common_2"]},
      "2026-07-29": {"1p2oRiQ8d6-e8-GK4vDm7lIil9WBcC48A":["saints_1"]},
      "2026-07-30": {"179mJaRF_mfMRbFXnYFlbZLyKVpvZFUXl":["common_4"]},
      "2026-07-31": {"1MT-pVjzZq4j0rVX0LVuK_n6RhN6JzxPD":["pastors"]},
      "2026-08-01": {"19Ziq8TtDvy3Zi9EwwFL6tbIs2DqUPW2C":["pastors"]},
      "2026-08-02": {"1XHqUhmoO_eUaViMGJMif3Y9RpJDaVyIy":["ordinary_1"]},
      "2026-08-03": {"1gLPaXoluhZcoUaaFWo-QUEc58OR8fQ9b":["common_1"]},
      "2026-08-04": {"1RVVdm0lV0CzV5xxEIqympOLbZq-9_lUy":["pastors"]},
      "2026-08-05": {"18yoEoZ39BL0vBrcmc_xIx-A9T3cZfvUF":["common_3"]},
      "2026-08-06": {"1i4lp-Vb5L487YmXm_wdUK5D6n14NZLlb":["transfiguration"]},
      "2026-08-07": {"1Dr1tr9t7ECU1ibivnpp8jIAsdYL1DGR_":["common_5"]},
      "2026-08-08": {"1o9Bgif6Pt_uf9NOUvZ8Orc2RH_DcI7is":["pastors","virgins_and_religious"]},
      "2026-08-09": {"1ae-KzqgRaT1SsUwJgB2HQ4yei_hGdaFe":["ordinary_2"]},
      "2026-08-10": {"1XNjUih0voYA9yXWtUSDUVs_Q7hsd1CnA":["martyrs"]},
      "2026-08-11": {"1Apz7uiyYNa3Um8Ii4R2cseJx_KaLo1BJ":["virgins_and_religious"]},
      "2026-08-12": {"1Za1W7n1cfaemK-PBRPn9KplFQut2xrv-":["common_3"]},
      "2026-08-13": {"1rBeh3-wy1L_7Fp9CGSq20c0n-FHUdIDI":["common_4"]},
      "2026-08-14": {"17BI8TQcnuukKBiUhVQQjWmrkz0QaUNHo":["martyrs"]},
      "2026-08-15": {"1KzK6azc5VKCzTkXjLJ0qwpWyuzz5mLKy":["assumption"],"1jPDawh3RdOnra1PDlh_HNOw72m2Qo_bW":["assumption"]},
      "2026-08-16": {"18qIY9-QOgSJU0PVvmOGJBywGgmBUFhnp":["ordinary_5"]},
      "2026-08-17": {"1wcCgi6preO8H8rbE5sMGCwrgFUUmUsnj":["common_1"]},
      "2026-08-18": {"1z-34kLGYKJUU9IaZpYp81TLiLWCF_uDU":["common_2"]},
      "2026-08-19": {"19OqUpyH2a-xy4jJal-BOPf1vCJiZgRaK":["common_3"]},
      "2026-08-20": {"1p2jAlNHS4sYmuHoOscmblhbdzAPo_MSr":["saints_2","virgins_and_religious"]},
      "2026-08-21": {"1j0ftn9e-_49hHGZQf2aDaz2QfwTjoai0":["pastors"]},
      "2026-08-22": {"1ceIjD-Xvb-du-8k476gn2YifnhuR_QGu":["mary_1_0822"]},
      "2026-08-23": {"1L30yq3OHdWb63N78pKfT99L5JZiXJFuK":["ordinary_6"]},
      "2026-08-24": {"1EpZv3ym3UBnxO9Z9xc7LgdIi7AZSAXrK":["apostles_1"]},
      "2026-08-25": {"1vmwKLUo3rfjKZ02WlIdWf4cFqXOcv4Rk":["common_2"]},
      "2026-08-26": {"1AFNZnZOCdEWFZTmtR7IdItc7R1DLmuAl":["common_3"]},
      "2026-08-27": {"1eetjGea-JKFAa1n5iA_2-6PnuN1xH-Pk":["saints_1"]},
      "2026-08-28": {"18alF9uNLPhstzQYSdkK8-AgRMDJbdme4":["pastors"]},
      "2026-08-29": {"1zI2sgv4ZNUyCPGYr-QA99tjayhBbgju2":["tw_john_baptist_martyrdom"]},
      "2026-08-30": {"1IhjhEYfnCdXxBdnIgevHjV9eGQUfLeBF":["ordinary_1"]},
      "2026-08-31": {"1GrIFrt4RHTQ4UrOP7aHFcdQy-9ESe8-d":["common_1"]},
      "2026-09-01": {"1B0kvA05CRzzuR1qmsKeEex7DMeXB9dld":["common_2"]},
      "2026-09-02": {"1IpaD5mbDGJrc1uItExgma55AaR7YE0Aj":["common_3"]},
      "2026-09-03": {"1fLbK8J0MNLotoRL_DiE3LEa92g77yV9h":["pastors"]},
      "2026-09-04": {"1on2dOwfDeQK5LgEdgZAf1wNHqSbPOWZk":["common_5"]},
      "2026-09-05": {"1W0xwW3m7SD7IvmTIK1onX6MEekjVxVoP":["common_6"],"1lFem59M-n75KBh1AKgf62dfDaPvQMK7M":["virgins_and_religious","saints_1"]},
      "2026-09-06": {"1oMKXjInBg-KU_2bWTCs8R8v-fh9B61AY":["ordinary_2"],"19ER6j3pZF3r9FyFeoX69A9v6CvLNgMd6":["ordinary_5"],"1ph0z0RpD-zHcU_kiT2qeleIgRlSGlQjx":[]},
      "2026-09-07": {"19oUvY4jSqtvQ3F2Cse5mYJ8JGt9-73Vm":["common_1"]},
      "2026-09-08": {"1iu11OrJRdOimwK_fTlhQJ1PF4D-EZkBx":["mary_1_0908"]},
      "2026-09-09": {"1j50hwj7cjF0Sz3pPBLKryfUJtFhQI_Sf":["common_3"]},
      "2026-09-10": {"1LA02XPL8L3bLZDfsuQlgyulJJGlHQWyN":["common_4"]},
      "2026-09-11": {"1n2ENmOY9wXUXb2cgLVt3KPLwclZC80nV":["common_5"]},
      "2026-09-12": {"1ph3YYGea9Ky2X_hlXQZghAxrHEl-RZq7":["common_6"],"1Ba65Hz5UlUyYXgMvU6D-cqqBqeUpRqtI":["mary_1_0912"]},
      "2026-09-13": {"1tufpTofrl0UVnOBe9L52r8AAujrD7TOV":["ordinary_1"]},
      "2026-09-14": {"1V28MHE5ZWYjEhmkPUSKl3mS1e4rDZLqU":["holy_cross"]},
      "2026-09-15": {"1DqmMWmfyOpXj42A6oKvnPIdBxMSmLDLU":["mary_1_0915"]},
      "2026-09-16": {"1OgPgvvGa6mM9D9PbuKmEQUnhgT8fkmI4":["martyrs","pastors"]},
      "2026-09-17": {"1U52e5EB_2W_SxI4WoyKeW3b0GUvSNsrF":["common_4"]},
      "2026-09-18": {"1SA98T9EaVIsqY1OV4ZVGkzW8eRZzvbMC":["common_5"]},
      "2026-09-19": {"1EpRbRgCIdweT-nMiIfH1iuunzacV_l7x":["common_6"]},
      "2026-09-20": {"1Nm0u5KwRG_T71KQhMHHGmtd3LeiVXioG":["ordinary_8"]},
      "2026-09-21": {"1wyHTZd4tLyJXol7tXrgA9m1ovAg87hg1":["apostles_1"]},
      "2026-09-22": {"11jW4JzrvuutRAyES5SsfDYi5l8e8qvMg":["common_2"]},
      "2026-09-23": {"1DKCcUO8ojDyMcEWpxsNvjdTacaVVyQtX":["virgins_and_religious"]},
      "2026-09-24": {"1okaLAG8g8kTF4KH5Go5wlEXi1GNkyoUW":["common_4"]},
      "2026-09-25": {"1SA98T9EaVIsqY1OV4ZVGkzW8eRZzvbMC":["common_5"]},
      "2026-09-26": {"1c_qJvB3OzGK_p8SSKZouLvm2Ggjj4Thr":["common_6"]},
      "2026-09-27": {"1nIJFywtUMGNzhZ8yOV3h6sDDn9Fh9dud":["ordinary_7"]},
      "2026-09-28": {"10fwSUBJ_i3XZ8QMAvTqYCczZ71nL2Jx8":["common_1"]},
      "2026-09-29": {"1rVgEYV7bbxWAwzukMkVyqCgNbr9heZwW":["angels"]},
      "2026-09-30": {"1cW83BpKVG5VT_vxbe5GWFk1XqM34xexY":["pastors"]},
      "2026-10-01": {"1urALLB2kUdjdVoSqOUKol4QwFaTyqhva":["virgins_and_religious"]},
      "2026-10-02": {"1kIHXmz0OHUF0ZdR9SmMyC5OJ8ygHKkfv":["angels"]},
      "2026-10-03": {"1SUP_nNUJrf8eTSeys3s0SktuAY_a46zJ":["common_6"]},
      "2026-10-04": {"16QLGPX5jOc8WeDvGHWzdx_HEQXROQdyI":["ordinary_1"]},
      "2026-10-05": {"15QgmqWzXVFMTI44SpFkqvhPfFlw7kv-d":["common_1"]},
      "2026-10-06": {"1K-JhNK_-NiD0AeV9_DiVt__RGaOnamnF":["common_2"]},
      "2026-10-07": {"1Rva3_53BrxohCM6PY13DRtWkKYe0p7VI":["mary_2"]},
      "2026-10-08": {"1aQ17YpwLJjBWY-KdyeMMV88Wyo-v8jhP":["common_4"]},
      "2026-10-09": {"1OjWdyCztZeAGBgW68sto6ElAmuSiOIyB":["common_5"]},
      "2026-10-10": {"12mM-TSvLcqXI_ZywXZ8Fmz5D7dmMUsZd":["common_6"]},
      "2026-10-11": {"1ayM7LZZHQoVFcso6iSSrL9pMeMD3rS1m":["ordinary_2"]},
      "2026-10-12": {"1GrlhQzIPK52T7iDfED07VVuDEGm6lUaJ":["common_1"]},
      "2026-10-13": {"1-KcWJjaoZ2iAHbrpzjM7Cq8gEnXqO6Vo":["common_2"]},
      "2026-10-14": {"1r7spsy0OTAwARhcKdbv52UJ5DlkSs7cK":["common_3"]},
      "2026-10-15": {"1F3hVE0GBTG34C2KYR4w7InQWxWqgYLcD":["virgins_and_religious"]},
      "2026-10-16": {"1ZiFNzpjizzG6WYxV_BXkqXUdrkNTlmxW":["common_5"]},
      "2026-10-17": {"12hvz0sV7uk80xRziPeHN7bH_EwXQkic1":["martyrs","pastors"]},
      "2026-10-18": {"1VxphbM7P8rvraOm-Jiv7IzgNvloHWcbw":["ordinary_8"],"1xotUDq6QJRv6odw-B7fRPmOjYcOFVefm":["ordinary_8"]},
      "2026-10-19": {"1nCul8lDEJ0VRJR0WeNb-nUfbXoxnHoLe":["common_1"]},
      "2026-10-20": {"1B1HtjiLNC9doEmLiZrkdzCAJUxspNpjs":["common_2"]},
      "2026-10-21": {"1TF9NvaABa8wPJg4x3PHICeiMsQ1E4dd-":["common_3"]},
      "2026-10-22": {"18SkJ3ba5F6K-kjDyTMHiJh-7_mZAxomX":["common_4"]},
      "2026-10-23": {"19AoHVWN9dNRQ47k_HOL2W5hqqA1Mq_r-":["common_5"]},
      "2026-10-24": {"1yzsqYOR7Jtsz5RQGguG_vYNuzDmWbFd5":["common_6"]},
      "2026-10-25": {"1FGd9v0AhIVZEG4vTPqU96W-JBZiDRJGW":["ordinary_3"]},
      "2026-10-26": {"1MPjhiwK3JTAsU8eFP2BJJcjRfR5lTtiJ":["common_1"]},
      "2026-10-27": {"19lUYvtNqaIg4j5zG8C0_LshnRGqJLjx7":["common_2"]},
      "2026-10-28": {"1zI65Pfx1Wiq0k7lKGInnFiA5b7mvS31R":["apostles_2"]},
      "2026-10-29": {"1-6DJu6PD1yCw-ahA3rv4u5F4Y8DibYJJ":["common_4"]},
      "2026-10-30": {"17aQXQFcz5AKtP6B5TtNmrp70TcNCQtT6":["common_5"]},
      "2026-10-31": {"18Ulz0NvBanBaDiP3cZ6oSJ2Bw_pX_5dr":["common_6"]},
      "2026-11-01": {"1vNEcY_7TVp87msXD4wA4P1BCQJ0HejXp":["all_saints"]},
      "2026-11-02": {"1kXV73eaLSdlyHk9Kk5s4BasiXpI0sfkN":["dead_1"],"1BkgY-ZRgtCgk0qhnY0xKS7qnOFg-T8w4":["dead_2"],"1PBtawz-3O3i0IUuAosEv9hWDa-uEYKwy":["dead_3"]},
      "2026-11-03": {"1OF_pbJRJb6mNCRybjVABE-WQFjxtmYmP":["common_2"]},
      "2026-11-04": {"16k-9sGKh1PJYp_Xqa3IjOkt7aFEWDTla":["pastors"]},
      "2026-11-05": {"16NUvn7gwP2y6Fa2axuh7bnG0j3AYTz0H":["common_4"]},
      "2026-11-06": {"1NjEOBh14Y5ainNpH1gtsgUhqy0zCvC5u":["common_5"]},
      "2026-11-07": {"19zp4W7mJXApFUYIS9sIDKqBuYcE4GIjv":["common_6"]},
      "2026-11-08": {"1xlPMlvUVo1p3W9KWp685Bsg2GRYU84uC":["ordinary_1"]},
      "2026-11-09": {"1fzHMtEK7tBvw4BnuBj60p7TW3gdsU0Ep":["dedication_of_a_church_2"]},
      "2026-11-10": {"1zoZIzviExEQmhjPi2VKLQpL-R5UlFmrr":["pastors"]},
      "2026-11-11": {"1ebEQ0vB8OHXjuYdEus68yZ756wsSB26F":["pastors"]},
      "2026-11-12": {"1Aa73wNB4F80NZFrg5264VXmKegjckMIX":["martyrs","pastors"]},
      "2026-11-13": {"1qmF2N-5jPFZYDJGgDmF0JJqX89Ass9Gb":["common_5"]},
      "2026-11-14": {"1rkmQUdex3TxHkkE00aDGVXxSxdc4qU0I":["common_6"]},
      "2026-11-15": {"1JhD2EkSUsvknW4hjFqUlXGbcRCK0sF2k":["ordinary_8"]},
      "2026-11-16": {"1DdFIm2NpwU4EimEeeRgMNg5_pk1FFeug":["common_1"]},
      "2026-11-17": {"1ekiUwRXmJ9cQTXi_iZFdlwfPGyjKgjXW":["saints_1","virgins_and_religious"]},
      "2026-11-18": {"1gaRxUUBic1MloBNzx2zNXXuPT0oZ4hRX":["common_3"],"1iiy_NQEiyNF5mbzmdmuvMGr_sRIG6vyq":["apostles_1"]},
      "2026-11-19": {"1p8sQWoCQX75bTfQI-nOUSfLKzwSo6AXN":["common_4"]},
      "2026-11-20": {"1YD2U24lvN7meEFReldRRW3ZHmxMaYm3h":["common_5"]},
      "2026-11-21": {"1w_mySaD2bGg6PdvvHBmiJATBgOzieLrz":["mary_1_1121"]},
      "2026-11-22": {"1ttC4FDidDFHlqLIrqlUnEBv3dQwWi08S":["christ_the_king"]},
      "2026-11-23": {"1zf6ACdUyihBWvlO_Ese_6vkpgnC-_cAq":["common_1"]},
      "2026-11-24": {"1dqfYSVGTeQk0ZMUCellbO-mvD-0skLEJ":["martyrs"]},
      "2026-11-25": {"1NtlVyV2Vulqc9sfAGRu2Nzvkoq6NhlWg":["common_3"]},
      "2026-11-26": {"1Fqlp3_W0PynEqERcETLRkDSfgQWQRXrO":["common_4"]},
      "2026-11-27": {"14GST-hn-InIzdUG5lT1gJgCH_QQ4olma":["common_5"]},
      "2026-11-28": {"11Wtb0LKvU1eS28CS4x6L5sd1uzme_0CW":["common_6"]}
    }),
    properSources: Object.freeze({
      annualSheets: [OFFICIAL.yearC, OFFICIAL.yearA],
      localPropers: OFFICIAL.localPropers,
      localFeasts: OFFICIAL.localFeasts,
      needsAndOccasions: OFFICIAL.needsAndOccasions
    }),
    calendar: Object.freeze({})
  });
})(globalThis);
