"""Pastoral instruction for placing the infant Jesus in the Christmas crib."""

CRIB_SECTION_NAMES = {
    "KR": "구유경배예식",
    "EN": "Rite of Veneration at the Crib",
    "VN": "Nghi thức kính viếng máng cỏ",
    "JP": "飼い葉桶の礼拝式",
    "LA": "Ritus adorationis ad praesepium",
    "ZH": "朝拜馬槽禮",
    "IT": "Rito di adorazione al presepe",
    "PT": "Rito de adoração do presépio",
    "ES": "Rito de adoración del pesebre",
    "DE": "Ritus der Anbetung an der Krippe",
}

CRIB_NAMES = {
    "KR": "구유 안치 예식 및 경배",
    "EN": "Placing the Infant Jesus in the Crib and Veneration",
    "VN": "Nghi thức đặt Hài Nhi Giêsu vào máng cỏ và kính viếng",
    "JP": "幼子イエスを飼い葉桶に安置する式と礼拝",
    "LA": "Depositio Infantis Iesu in praesepio et adoratio",
    "ZH": "安放耶穌聖嬰及朝拜馬槽禮",
    "IT": "Deposizione di Gesù Bambino nella mangiatoia e adorazione",
    "PT": "Colocação do Menino Jesus na manjedoura e adoração",
    "ES": "Colocación del Niño Jesús en el pesebre y adoración",
    "DE": "Einlegen des Jesuskindes in die Krippe und Anbetung",
}

CRIB_RUBRICS = {
    "KR": "지역에따라 미사 전 혹은 미사 후에 아기예수님을 구유에 모시는 행렬과 신자들의 구유경배를 실시한다.",
    "EN": "According to local custom, a procession to place the Infant Jesus in the crib and the veneration of the crib by the faithful take place before or after Mass.",
    "VN": "Tùy theo tập quán địa phương, trước hoặc sau Thánh lễ, cử hành cuộc rước đặt Hài Nhi Giêsu vào máng cỏ và để các tín hữu kính viếng máng cỏ.",
    "JP": "地域の慣習に従い、ミサの前または後に、幼子イエスを飼い葉桶に安置する行列と、信者による飼い葉桶の礼拝を行う。",
    "LA": "Pro locorum consuetudine, ante vel post Missam fit processio ad Infantem Iesum in praesepio deponendum et adoratio praesepii a fidelibus.",
    "ZH": "按照當地習慣，在彌撒前或彌撒後，舉行恭迎耶穌聖嬰安放於馬槽的遊行，並由信友朝拜馬槽。",
    "IT": "Secondo l’uso locale, prima o dopo la Messa si svolgono la processione per deporre Gesù Bambino nella mangiatoia e l’adorazione del presepe da parte dei fedeli.",
    "PT": "Conforme o costume local, antes ou depois da Missa, realizam-se a procissão para colocar o Menino Jesus na manjedoura e a adoração do presépio pelos fiéis.",
    "ES": "Según la costumbre local, antes o después de la Misa se realizan la procesión para colocar al Niño Jesús en el pesebre y la adoración del pesebre por los fieles.",
    "DE": "Je nach örtlichem Brauch finden vor oder nach der Messe die Prozession zum Einlegen des Jesuskindes in die Krippe und die Anbetung an der Krippe durch die Gläubigen statt.",
}

def christmas_crib(rubrics):
    return {
        "insertRites": [{
            "at": "start",
            "section": "christmas_crib",
            "names": CRIB_SECTION_NAMES,
        }, {
            "at": "start",
            "rite": "christmas_crib",
            "sourceOnly": True,
            "names": CRIB_NAMES,
        }],
        "riteData": {
            lang: {"christmas_crib": {"lines": [{"rubric": rubric}]}}
            for lang, rubric in rubrics.items()
        },
    }


CHRISTMAS_CRIB = christmas_crib(CRIB_RUBRICS)

NIGHT_CRIB_CONDITIONS = {
    "KR": "전야미사가 없거나 전야미사때 구유경배를 하지 않은 본당에서는, ",
    "EN": "In parishes where no Vigil Mass is celebrated or the crib was not venerated at the Vigil Mass, ",
    "VN": "Tại các giáo xứ không cử hành lễ vọng hoặc chưa kính viếng máng cỏ trong lễ vọng, ",
    "JP": "前晩のミサがない、または前晩のミサで飼い葉桶の礼拝を行わなかった小教区では、",
    "LA": "In paroeciis in quibus Missa in vigilia non celebratur aut praesepium in ea non adoratur, ",
    "ZH": "若堂區沒有舉行前夕彌撒，或在前夕彌撒未舉行朝拜馬槽禮，",
    "IT": "Nelle parrocchie in cui non si celebra la Messa della vigilia o non si è svolta l’adorazione al presepe durante la vigilia, ",
    "PT": "Nas paróquias onde não se celebra a Missa da vigília ou não se realizou nela a adoração do presépio, ",
    "ES": "En las parroquias donde no se celebra la Misa de la vigilia o no se realizó en ella la adoración del pesebre, ",
    "DE": "In Gemeinden, in denen keine Vigilmesse gefeiert wird oder bei ihr keine Anbetung an der Krippe stattfand, ",
}


def night_crib_rubric(lang):
    rubric = CRIB_RUBRICS[lang]
    return NIGHT_CRIB_CONDITIONS[lang] + rubric[0].lower() + rubric[1:]


CHRISTMAS_NIGHT_CRIB = christmas_crib({
    lang: night_crib_rubric(lang) for lang in CRIB_RUBRICS
})


US_CRIB_BLESSING = {
    "source": {"title": "Blessing of a Christmas Manger or Nativity Scene", "authority": "USCCB", "pdfPages": [1],
               "url": "https://www.usccb.org/prayers/blessing-christmas-manger-or-nativity-scene"},
    "lines": [
        {"rubric": "The blessing of the Christmas manger or nativity scene may take place on the Vigil of Christmas or at another suitable time."},
        {"rubric": "All make the sign of the cross as the leader says:"},
        {"sp": "Leader", "text": "Our help is in the name of the Lord."},
        {"sp": "R.", "text": "Who made heaven and earth."},
        {"rubric": "One of those present or the leader reads a text of sacred Scripture, for example, Luke 2:1–8 or Isaiah 7:10–15."},
        {"sp": "Reader", "text": "The Gospel of the Lord."},
        {"sp": "R.", "text": "Praise to you, Lord Jesus Christ."},
        {"rubric": "The leader prays with hands joined:"},
        {"sp": "Leader", "text": """God of every nation and people,
from the very beginning of creation
you have made manifest your love:
when our need for a Savior was great
you sent your Son to be born of the Virgin Mary.
To our lives he brings joy and peace,
justice, mercy, and love.
Lord,
bless all who look upon this manger;
may it remind us of the humble birth of Jesus,
and raise our thoughts to him,
who is God-with-us and Savior of all,
and who lives and reigns forever and ever."""},
        {"sp": "R.", "text": "Amen."},
    ],
}

ES_CRIB_BLESSING = {
    "source": {"title": "Bendicional, XXXVIII, 1264–1270", "authority": "Conferencia Episcopal Española",
               "pdfPages": [283, 284],
               "url": "https://diocesisdesololachimaltenango.com/wp-content/uploads/2024/01/Bendicional.pdf#page=283"},
    "lines": [
        {"rubric": "Si la bendición se hace al comienzo de la Misa, se hace después del canto de entrada y del saludo inicial. Si se hace al final, después de la oración de la comunión."},
        {"sp": "Celebrante", "text": """Hermanos: Con la celebración de la Eucaristía vamos a dar comienzo (hemos dado comienzo) a las solemnes fiestas de Navidad de este año.
La imagen de Jesús en el pesebre nos ayudará a recordar los misterios que celebramos estos días en la liturgia. Pidamos, pues, a Dios Padre, que la contemplación de este Belén o nacimiento avive nuestra fe en su Hijo, que se ha hecho hombre para hacernos partícipes de su Pascua."""},
        {"rubric": "Terminada esta monición se hace un breve silencio. Luego el celebrante bendice el pesebre con una de las siguientes oraciones:"},
        {"sp": "Celebrante", "text": "Oremos."},
        {"sp": "Celebrante", "text": """Señor Dios, Padre nuestro,
que tanto amaste al mundo
que nos entregaste a tu Hijo único
nacido de María, la Virgen,
dígnate bendecir ✠ este nacimiento
y a la comunidad cristiana que está aquí presente,
para que las imágenes de este Belén
ayuden a profundizar en la fe
a los adultos y a los niños.
Te lo pedimos por Jesús, tu Hijo amado,
que vive y reina por los siglos de los siglos."""},
        {"sp": "R.", "text": "Amén."},
        {"rubric": "O bien:"},
        {"sp": "Celebrante", "text": """Oh Dios, Padre nuestro,
que tanto amaste al mundo
que nos has entregado a tu único Hijo Jesús,
nacido de la Virgen María,
para salvarnos y llevarnos de nuevo a ti,
te pedimos que con tu bendición ✠
estas imágenes del nacimiento
nos ayuden a celebrar la Navidad con alegría
y a ver a Cristo presente
en todos los que necesitan nuestro amor.
Te lo pedimos en el nombre de Jesús,
tu Hijo amado,
que vive y reina por los siglos de los siglos."""},
        {"sp": "R.", "text": "Amén."},
    ],
}
