"""Fixed prayers checked against the Roman Missal editions supplied with the project."""


def rubric(text):
    return {"rubric": text}


def spoken(speaker, text):
    return {"sp": speaker, "text": text}


def ash(edition, pages, speaker, people, introduction, invitation, silence, first, alternative, second,
        amen, imposition, repent, dust, concluding):
    return {"blessing_and_distribution_of_ashes": {
        "source": {"edition": edition, "pdfPages": pages},
        "lines": [
            rubric(introduction), spoken(speaker, invitation), rubric(silence),
            spoken(speaker, first), spoken(people, amen), rubric(alternative),
            spoken(speaker, second), spoken(people, amen), rubric(imposition),
            spoken(speaker, repent), rubric(alternative), spoken(speaker, dust), rubric(concluding),
        ],
    }}


ASHES = {
    "KR": ash(
        "한국천주교주교회의 『로마 미사 경본』", [215, 216, 217], "✚", "◎",
        "강론이 끝난 다음, 주례 사제는 손을 모으고 서서 말한다.",
        "사랑하는 형제 여러분, 하느님 아버지께서 넘치는 은총을 베푸시어\n참회의 뜻으로 우리 머리에 얹는 이 재에\n강복해 주시도록 간청합시다.",
        "잠깐 침묵하며 기도한 다음, 사제는 팔을 벌리고 계속한다.",
        "하느님, 비천한 사람을 굽어보시고 속죄하는 사람을 용서하시니\n저희 기도를 자애로이 들으시고\n이 재를 머리에 받으려는 하느님의 종들에게 ✠ 강복하소서.\n저희가 하느님의 은총으로\n사순 시기의 재계를 충실히 지키고 마음을 깨끗이 하여\n성자의 파스카 축제를 잘 준비하게 하소서.\n우리 주 그리스도를 통하여 비나이다.",
        "또는",
        "하느님, 죄인들의 죽음을 바라지 않으시고 오직 회개를 바라시니\n저희의 간절한 기도를 인자로이 들으시고 자비를 베푸시어\n저희 머리에 얹으려는 이 재에 ✠ 강복하소서.\n저희가 바로 재임을 알고\n먼지로 돌아가리라는 것을 알고 있사오니\n사순 시기에 정성껏 재계를 지켜 죄를 용서받고 새 생명을 얻어\n부활하시는 성자의 모습을 닮게 하소서.\n성자께서는 영원히 살아 계시며 다스리시나이다.",
        "아멘.",
        "사제는 말없이 재에 성수를 뿌린다. 그다음에 사제는 모든 사람의 머리 위에 재를 얹어 주며 말한다.",
        "회개하고 복음을 믿어라.",
        "사람아, 너는 먼지이니, 먼지로 돌아갈 것을 생각하여라.",
        "그동안 아래의 노래를 부른다.",
    ),
    "EN": ash(
        "The Roman Missal, Third Edition", [208, 209], "C.", "ALL",
        "After the Homily, the Priest, standing with hands joined, says:",
        "Dear brethren (brothers and sisters), let us humbly ask God our Father\nthat he be pleased to bless with the abundance of his grace\nthese ashes, which we will put on our heads in penitence.",
        "After a brief prayer in silence, and, with hands extended, he continues:",
        "O God, who are moved by acts of humility\nand respond with forgiveness to works of penance,\nlend your merciful ear to our prayers\nand in your kindness pour out the grace of your ✠ blessing\non your servants who are marked with these ashes,\nthat, as they follow the Lenten observances,\nthey may be worthy to come with minds made pure\nto celebrate the Paschal Mystery of your Son.\nThrough Christ our Lord.",
        "Or:",
        "O God, who desire not the death of sinners,\nbut their conversion,\nmercifully hear our prayers\nand in your kindness be pleased to bless ✠ these ashes,\nwhich we intend to receive upon our heads,\nthat we, who acknowledge we are but ashes\nand shall return to dust,\nmay, through a steadfast observance of Lent,\ngain pardon for sins and newness of life\nafter the likeness of your Risen Son.\nWho lives and reigns for ever and ever.",
        "Amen.",
        "He sprinkles the ashes with holy water, without saying anything. Then the Priest places ashes on the head of all those present who come to him, and says to each one:",
        "Repent, and believe in the Gospel.",
        "Remember that you are dust, and to dust you shall return.",
        "Meanwhile, the following are sung:",
    ),
    "LA": ash(
        "Missale Romanum, editio typica tertia", [123, 124], "C.", "P.",
        "Post homiliam, sacerdos stans, manibus iunctis, dicit:",
        "Deum Patrem, fratres caríssimi, supplíciter deprecémur,\nut hos cíneres, quos pæniténtiæ causa\ncapítibus nostris impónimus,\nubertáte grátiæ suæ benedícere dignétur.",
        "Et, post brevem orationem in silentio, manibus extensis, prosequitur:",
        "Deus, qui humiliatióne flécteris et satisfactióne placáris,\naurem tuæ pietátis précibus nostris inclína,\net super fámulos tuos,\nhorum cínerum aspersióne contáctos,\ngrátiam tuæ benedictiónis ✠ effúnde propítius,\nut, quadragesimálem observántiam prosequéntes,\nad Fílii tui paschále mystérium celebrándum\npurificátis méntibus perveníre mereántur.\nPer Christum Dóminum nostrum.",
        "Vel:",
        "Deus, qui non mortem sed conversiónem\ndesíderas peccatórum,\npreces nostras cleménter exáudi,\net hos cíneres,\nquos capítibus nostris impóni decérnimus\nbenedícere ✠ pro tua pietáte dignáre,\nut qui nos cínerem esse\net in púlverem reversúros cognóscimus\nquadragesimális exercitatiónis stúdio,\npeccatórum véniam\net novitátem vitæ,\nad imáginem Fílii tui resurgéntis, cónsequi valeámus.\nQui vivit et regnat in sǽcula sæculórum.",
        "Amen.",
        "Et aspergit cineres aqua benedicta, nihil dicens. Deinde sacerdos imponit cineres omnibus astantibus, qui ad ipsum accedunt, dicens singulis:",
        "Pænitémini, et crédite Evangélio.",
        "Meménto, homo, quia pulvis es, et in púlverem revertéris.",
        "Interim cantatur:",
    ),
    "IT": ash(
        "Messale Romano, terza edizione italiana", [152, 153], "C.", "Tutti",
        "Dopo l’omelia, il sacerdote, stando in piedi, dice a mani giunte:",
        "Fratelli e sorelle, supplichiamo Dio nostro Padre\nperché con l’abbondanza della sua grazia\nbenedica queste ceneri, che poniamo sul nostro capo\nin segno di penitenza.",
        "Dopo un breve momento di preghiera silenziosa, prosegue con le braccia allargate:",
        "O Dio, che hai pietà di chi si pente\ne doni la tua pace a chi si converte,\nascolta con paterna bontà\nle preghiere del tuo popolo\ne benedici ✠ questi tuoi figli\nche riceveranno l’austero simbolo delle ceneri,\nperché, attraverso l’itinerario spirituale della Quaresima,\ngiungano completamente rinnovati\na celebrare la Pasqua del tuo Figlio.\nEgli vive e regna nei secoli dei secoli.",
        "Oppure:",
        "O Dio, che non vuoi la morte dei peccatori\nma la conversione,\nascolta benigno la nostra preghiera\ne benedici ✠ queste ceneri,\nche stiamo per imporre sul nostro capo\nriconoscendo che noi siamo polvere\ne in polvere ritorneremo;\nl’esercizio della penitenza quaresimale\nci ottenga il perdono dei peccati\ne una vita rinnovata a immagine del tuo Figlio risorto.\nEgli vive e regna nei secoli dei secoli.",
        "Amen.",
        "Il sacerdote asperge le ceneri con l’acqua benedetta senza dire nulla. Poi impone le ceneri a quanti si presentano a lui e dice a ciascuno:",
        "Convertitevi e credete nel Vangelo.",
        "Ricordati, uomo, che polvere tu sei e in polvere ritornerai.",
        "Nel frattempo si canta:",
    ),
}

ASHES["VN"] = ash(
    "Sách lễ Rôma, ấn bản tiếng Việt lưu trong dự án", [747, 748], "CT.", "CĐ.",
    "Sau bài giảng, chủ tế đứng chắp tay nói:",
    "Anh chị em thân mến, chúng ta hãy thinh lặng trước nhan thánh Chúa, và khiêm tốn xin Người giáng phúc cho chúng ta, để cử chỉ sám hối chúng ta sắp làm được Chúa thương chấp nhận.",
    "Thinh lặng cầu nguyện giây lát, chủ tế dang tay đọc:",
    "Lạy Chúa, Chúa nhân từ đối với ai khiêm tốn, và thứ tha cho kẻ biết ăn năn. Xin nghe lời chúng con khẩn nguyện và rộng tay giáng phúc cho hết thảy chúng con sắp nhận lấy tro này, để chúng con kiên trì giữ bốn mươi ngày chay thánh, và nhờ đó được nên tinh tuyền, xứng đáng cử hành mầu nhiệm Vượt Qua của Ðức Ki-tô, Con Một Chúa, Ðấng hằng sống và hiển trị muôn đời.",
    "Hoặc:",
    "Lạy Chúa, Chúa không muốn cho người có tội phải chết, nhưng muốn họ sám hối ăn năn. Xin dủ thương nghe lời chúng con cầu nguyện và thánh ✠ hoá nắm tro mà chúng con sẽ xức lên đầu để tỏ dấu nhìn nhận mình chỉ là thân cát bụi và sẽ trở về cát bụi. Xin giúp chúng con hằng cố gắng giữ Mùa Chay thánh này để được Chúa thứ tha tội lỗi và biết sống một đời sống mới theo hình ảnh Con Chúa Phục Sinh, Ðấng hằng sống và hiển trị muôn đời.",
    "Amen.",
    "Chủ tế thinh lặng rảy nước thánh, rồi xức tro cho từng người có mặt và nói:",
    "Hãy ăn năn sám hối và đón nhận tin mừng.",
    "Ta là thân cát bụi sẽ trở về cát bụi.",
    "Trong khi đó hát tiền xướng.",
)

ASHES["KR"]["blessing_and_distribution_of_ashes"]["lines"].extend([
    rubric("첫째 따름 노래"),
    spoken("◎", "베옷으로 갈아입고 잿더미에 앉아 단식하며\n주님께 눈물로 간청하세.\n우리 하느님은 한없이 자비로우시니\n우리 죄를 용서하시리라."),
    rubric("둘째 따름 노래"),
    spoken("◎", "성전 문과 제단 사이에서 주님을 섬기는 사제들이\n눈물로 간청하리라.\n용서하소서, 주님, 당신의 백성을 용서하소서.\n주님, 당신을 찬송하는 입을 막지 마소서."),
    rubric("셋째 따름 노래"),
    spoken("◎", "주님, 저의 죄악을 없애소서."),
    rubric("시편 51(50)편의 각 절 끝에 셋째 따름 노래를 반복할 수 있다."),
    rubric("응송"),
    spoken("◎", "저희가 모르고 죄를 지었을지라도 뉘우치며 살고자 하오니, 갑자기 죽음을 맞지 않게 하시고, 회개할 시간을 주소서. * 주님, 당신께 죄를 지었사오니, 저희를 불쌍히 여기소서."),
    spoken("○", "저희 구원의 하느님, 저희를 도우소서. 주님 이름의 영광을 위하여 저희를 구하소서."),
    spoken("◎", "* 주님, 당신께."),
    rubric("다른 알맞은 노래도 부를 수 있다. 재의 예식이 끝나면 사제는 손을 씻은 다음, 보편 지향 기도를 바치고 보통 하던 대로 미사를 계속한다."),
])

ASHES["EN"]["blessing_and_distribution_of_ashes"]["lines"].extend([
    rubric("Antiphon 1"),
    spoken("ALL", "Let us change our garments to sackcloth and ashes,\nlet us fast and weep before the Lord,\nthat our God, rich in mercy, might forgive us our sins."),
    rubric("Antiphon 2"),
    spoken("ALL", "Let the priests, the ministers of the Lord,\nstand between the porch and the altar and weep and cry out:\nSpare, O Lord, spare your people;\ndo not close the mouths of those who sing your praise, O Lord."),
    rubric("Antiphon 3"),
    spoken("ALL", "Blot out my transgressions, O Lord."),
    rubric("This may be repeated after each verse of Psalm 51 (50) (Have mercy on me, O God)."),
    rubric("Responsory"),
    spoken("R.", "Let us correct our faults which we have committed in ignorance,\nlet us not be taken unawares by the day of our death, looking in vain for leisure to repent. * Hear us, O Lord, and show us your mercy, for we have sinned against you."),
    spoken("V.", "Help us, O God our Savior; for the sake of your name, O Lord, set us free. * Hear us, O Lord …"),
    rubric("Another appropriate chant may also be sung. After the distribution of ashes, the Priest washes his hands and proceeds to the Universal Prayer, and continues the Mass in the usual way."),
])


CANDLE_PRAYERS = {
    "first": {
        "KR": "모든 빛의 샘", "EN": "Source of all light", "LA": "Omnis luminis fons",
        "IT": "Fonte e principio di ogni luce", "VN": "Nguồn ánh sáng thật",
    },
    "second": {
        "KR": "참빛이신 하느님", "EN": "O God, true light", "LA": "Deus, lumen verum",
        "IT": "O Dio, vera luce",
    },
}
CANDLE_CHANTS = {
    "canticum": {
        "KR": "다른 민족들에게는 (루카 2,29-32)", "EN": "A light for revelation (Luke 2:29–32)",
        "LA": "Lumen ad revelationem (Lc 2,29-32)", "IT": "Luce per rivelarti (Lc 2,29-32)",
    },
    "sion": {
        "KR": "시온아, 너의 신방을", "EN": "Sion, adorn your bridal chamber",
        "LA": "Adorna thalamum tuum", "IT": "Adorna il tuo talamo",
    },
}


def candle_options(source, labels, variants, introduction=()):
    return {
        "source": source,
        "choices": {key: labels[key] for key in variants},
        "variants": {key: {"lines": [*introduction, *lines]} for key, lines in variants.items()},
    }


def candles(edition, pages, procession, solemn_entrance, *, address, prayers,
            invocation, invitation, chant_intro=None, chants=None):
    source = {"edition": edition, "pdfPages": pages}
    parts = {
        "blessing_of_candles": {
            "source": source,
            "variants": {
                "procession": {"lines": [rubric(procession)]},
                "solemn_entrance": {"lines": [rubric(solemn_entrance)]},
            },
        },
        "candle_address": {"source": source, "lines": address},
        "candle_blessing_prayer": candle_options(source, CANDLE_PRAYERS, prayers, invocation),
        "candle_procession_invitation": {"source": source, "lines": invitation},
    }
    if chants:
        parts["candle_processional_chant"] = candle_options(source, CANDLE_CHANTS, chants, [chant_intro])
    return parts


CANDLES = {
    "KR": candles(
        "한국천주교주교회의 『로마 미사 경본』",
        [664, 665, 666, 667, 668],
        "정해진 시간에 신자들은 행렬하여 들어갈 성당 바깥의 적당한 장소나 소성당에 모인다. 신자들은 불을 켜지 않은 초를 손에 들고 있는다.",
        "행렬할 수 없는 곳에서는, 신자들은 손에 초를 들고 성당 안에 모인다. 사제는 흰색 제의를 입고 봉사자들과 몇몇 신자들과 함께 문간이나 신자들이 예식에 잘 참여할 수 있는 알맞은 자리로 나온다.",
        address=[
            rubric("신자들은 초에 불을 켜고 그동안 아래의 따름 노래나 다른 알맞은 노래를 부른다."),
            spoken("◎", "보라, 우리 주님이 권능을 떨치며 오시어\n당신 종들의 눈을 밝혀 주시리라. 알렐루야."),
            rubric("노래가 끝나면 사제는 교우들을 바라보며 십자 성호를 긋고 보통 때와 같이 인사한다."),
            spoken("✚", "성부와 성자와 성령의 이름으로."),
            spoken("◎", "아멘."),
            spoken("✚", "사랑하는 형제 여러분,\n사십 일 전에 우리는 주님의 성탄 축제를 기쁘게 지냈습니다.\n오늘은 마리아와 요셉이 예수님을 성전에서 봉헌한 거룩한 날입니다.\n예수님께서는 이 예식으로 율법의 규정을 지키시고\n당신을 믿는 백성을 만나셨습니다.\n성령의 인도를 받은 한나와 시메온 두 노인은 성전에 나와서\n성령의 비추심으로 주님을 알아보고 기쁨에 넘쳐 증언하였습니다.\n우리도 성령의 이끄심으로 이 자리에 모여 왔으니\n그리스도를 맞이하러 하느님의 집으로 나아갑시다.\n그리스도께서 영광스럽게 오실 때까지는\n파스카 신비를 거행하며 빵을 나눌 때\n우리는 그분을 만나고 알아 뵈올 것입니다."),
        ],
        invocation=[
            rubric("이 권고 다음에 사제는 팔을 벌리고 아래의 기도를 바치며 초를 축복한다."),
        ],
        prayers={
            "first": [
                spoken("✚", "기도합시다.\n모든 빛의 샘이시며 근원이신 하느님,\n오늘 모든 민족들을 비추시는 계시의 빛을\n의로운 시메온에게 보여 주셨으니\n저희의 간절한 기도를 들으시어\n이 초에 ✠ 강복하시고 거룩하게 하시며\n이 초를 손에 들고 하느님의 이름을 찬미하는 백성의 정성을 굽어보시어\n현세에서 덕을 닦아 마침내 영원한 빛에 이르게 하소서.\n우리 주 그리스도를 통하여 비나이다."),
                spoken("◎", "아멘."),
            ],
            "second": [
                spoken("✚", "참빛이신 하느님,\n하느님께서는 영원한 빛을 창조하시고 온 누리를 비추시니\n신자들의 마음을 밝혀 주시고\n성전에서 저희가 바치는 이 초의 광채로\n마침내 모든 이가 하느님의 영원한 빛에 이르게 하소서.\n우리 주 그리스도를 통하여 비나이다."),
                spoken("◎", "아멘."),
            ],
        },
        invitation=[
            rubric("사제는 말없이 초에 성수를 뿌린다. 그리고 행렬을 하기 전에 향로에 향을 넣는다."),
            rubric("사제는 부제나 봉사자에게서 준비된 촛불을 받아 들고 행렬을 시작한다. 부제는(부제가 없으면 사제가) 다음과 같이 외친다."),
            spoken("✚", "평화의 행렬로 주님을 맞이하러 갑시다."),
            rubric("또는"),
            spoken("✚", "평화의 행렬을 합시다."),
            rubric("경우에 따라 모두 응답한다."),
            spoken("◎", "그리스도의 이름으로. 아멘."),
        ],
        chant_intro=rubric("모두 촛불을 들고 행렬한다. 후렴과 찬가, 따름 노래 또는 다른 알맞은 노래를 부른다."),
        chants={
            "canticum": [
                spoken("◎", "다른 민족들에게는 계시의 빛이요, 당신 백성 이스라엘에게는 영광이옵니다."),
                spoken("○", "주님, 당신 말씀대로 이제는 당신 종을 평화로이 떠나게 하소서. ◎"),
                spoken("○", "제 눈으로 당신 구원을 보았나이다. ◎"),
                spoken("○", "당신이 모든 민족들 앞에 마련하신 구원이니 ◎"),
            ],
            "sion": [spoken("◎", "시온아, 너의 신방을 꾸미고 임금님 그리스도를 모셔라.\n하늘의 문이신 마리아를 맞이하여라.\n마리아가 새로운 빛, 영광의 임금님을 데려오셨네.\n샛별이 뜨기 전에 동정녀가 아드님을 품에 안고 오셨네.\n시메온은 아드님을 두 팔로 받아들고 백성에게 외쳤네.\n이 아기는 삶과 죽음의 주님이시며 세상의 구원자시다.")],
        },
    ),
    "EN": candles(
        "The Roman Missal, Third Edition",
        [814, 815, 816, 817],
        "The faithful gather outside the church. When the Priest arrives for the blessing, the candles are lit and the antiphon or another appropriate chant is sung. The Priest makes the Sign of the Cross and greets the people.",
        "The faithful gather in the church holding candles. At the place of blessing the candles are lit and the antiphon or another appropriate chant is sung. The Priest greets the people.",
        address=[
            spoken("C.", "Dear brethren (brothers and sisters),\nforty days have passed since we celebrated the joyful feast\nof the Nativity of the Lord.\nToday is the blessed day\nwhen Jesus was presented in the Temple by Mary and Joseph.\nOutwardly he was fulfilling the Law,\nbut in reality he was coming to meet his believing people.\nPrompted by the Holy Spirit,\nSimeon and Anna came to the Temple.\nEnlightened by the same Spirit,\nthey recognized the Lord\nand confessed him with exultation.\nSo let us also, gathered together by the Holy Spirit,\nproceed to the house of God to encounter Christ.\nThere we shall find him\nand recognize him in the breaking of the bread,\nuntil he comes again, revealed in glory."),
        ],
        invocation=[
            rubric("After the address the Priest blesses the candles, saying, with hands extended:"),
        ],
        prayers={
            "first": [
                spoken("C.", "Let us pray.\nO God, source and origin of all light,\nwho on this day showed to the just man Simeon\nthe Light for revelation to the Gentiles,\nwe humbly ask that,\nin answer to your people’s prayers,\nyou may be pleased to sanctify with your blessing ✠ these candles,\nwhich we are eager to carry in praise of your name,\nso that, treading the path of virtue,\nwe may reach that light which never fails.\nThrough Christ our Lord."),
                spoken("ALL", "Amen."),
            ],
            "second": [
                spoken("C.", "O God, true light, who create light eternal,\nspreading it far and wide,\npour, we pray, into the hearts of the faithful\nthe brilliance of perpetual light,\nso that all who are brightened in your holy temple\nby the splendor of these candles\nmay happily reach the light of your glory.\nThrough Christ our Lord."),
                spoken("ALL", "Amen."),
            ],
        },
        invitation=[
            rubric("He sprinkles the candles with holy water without saying anything, and puts incense into the thurible for the procession."),
        ],
        chant_intro=rubric("All carry lighted candles. As the procession moves forward, one of the antiphons and canticle or another appropriate chant is sung."),
        chants={
            "canticum": [
                spoken("Ant.", "A light for revelation to the Gentiles\nand the glory of your people Israel."),
                spoken("V.", "Lord, now you let your servant go in peace,\nin accordance with your word."),
                spoken("V.", "For my eyes have seen your salvation."),
                spoken("V.", "Which you have prepared in the sight of all peoples."),
            ],
            "sion": [spoken("Ant.", "Sion, adorn your bridal chamber and welcome Christ the King; take Mary in your arms, who is the gate of heaven, for she herself is carrying the King of glory and new light. A Virgin she remains, though bringing in her hands the Son before the morning star begotten, whom Simeon, taking in his arms announced to the peoples as Lord of life and death and Savior of the world.")],
        },
    ),
    "LA": candles(
        "Missale Romanum, editio typica tertia",
        [422, 423, 424],
        "Fideles congregantur extra ecclesiam. Accenduntur candelæ, cantatur antiphona, et sacerdos populum salutat.",
        "Fideles congregantur in ecclesia candelas manibus tenentes. Accenduntur candelæ, cantatur antiphona, et sacerdos populum salutat.",
        address=[
            spoken("C.", "Fratres caríssimi: Ante dies quadragínta celebrávimus cum gáudio festum Nativitátis Dómini. Hódie vero occúrrit dies ille beátus, quo Iesus a María et Ioseph præsentátus est in templo, extérius quidem legem implens, rerum veritáte autem occúrrens pópulo suo credénti. Spíritu Sancto impúlsi, in templum venérunt beáti illi senes et cognovérunt Dóminum eódem Spíritu illumináti, et conféssi sunt eum in exsultatióne. Ita et nos, congregáti in unum per Spíritum Sanctum, procedámus ad domum Dei óbviam Christo. Inveniémus eum et cognoscémus in fractióne panis, donec véniat maniféstus in glória."),
        ],
        invocation=[],
        prayers={
            "first": [
                spoken("C.", "Orémus.\nDeus, omnis lúminis fons et orígo,\nqui iusto Simeóni Lumen ad revelatiónem géntium\nhódie demonstrásti,\nte súpplices deprecámur,\nut hos céreos sanctificáre tua ✠ benedictióne dignéris,\ntuæ plebis vota suscípiens,\nquæ ad tui nóminis laudem eos gestatúra concúrrit,\nquátenus per virtútum sémitam\nad lucem indeficiéntem perveníre mereátur.\nPer Christum Dóminum nostrum."),
                spoken("P.", "Amen."),
            ],
            "second": [
                spoken("C.", "Deus, lumen verum, ætérnæ lucis propagátor et auctor,\ncórdibus infúnde fidélium perpétui lúminis claritátem,\nut, quicúmque in templo sancto tuo\nsplendóre præséntium lúminum adornántur,\nad lumen glóriæ tuæ felíciter váleant perveníre.\nPer Christum Dóminum nostrum."),
                spoken("P.", "Amen."),
            ],
        },
        invitation=[
            rubric("Et aspergit candelas aqua benedicta, nihil dicens, incensum imponit ad processionem."),
        ],
        chant_intro=rubric("Omnes, candelas accensas gestant. Progrediente processione cantatur una alterave ex antiphonis quæ sequuntur, scilicet antiphona Lumen ad revelatiónem cum cantico (Lc 2,29-32), vel antiphona Adórna vel alius cantus aptus."),
        chants={
            "canticum": [
                spoken("Ant.", "Lumen ad revelatiónem géntium,\net glóriam plebis tuæ Israel."),
                spoken("V.", "Nunc dimíttis servum tuum, Dómine,\nsecúndum verbum tuum in pace."),
                spoken("V.", "Quia vidérunt óculi mei salutáre tuum."),
                spoken("V.", "Quod parásti ante fáciem ómnium populórum."),
            ],
            "sion": [spoken("Ant.", "Adórna thálamum tuum, Sion, et súscipe Regem Christum: ampléctere Maríam, quæ est cæléstis porta: ipsa enim portat Regem glóriæ novi lúminis: subsístit Virgo, addúcens mánibus Fílium ante lucíferum génitum: quem accípiens Símeon in ulnas suas, prædicávit pópulis, Dóminum eum esse vitæ et mortis, et Salvatórem mundi.")],
        },
    ),
    "IT": candles(
        "Messale Romano, terza edizione italiana",
        [610, 611, 612],
        "I fedeli si radunano fuori della chiesa. Si accendono le candele e si canta l’antifona. Il sacerdote saluta il popolo.",
        "I fedeli si radunano nella chiesa. Si accendono le candele mentre si canta l’antifona. Il sacerdote saluta il popolo.",
        address=[],
        invocation=[
            rubric("Dopo la monizione il sacerdote benedice le candele dicendo, a braccia allargate:"),
        ],
        prayers={
            "first": [
                spoken("C.", "Preghiamo.\nO Dio, fonte e principio di ogni luce,\nche oggi hai manifestato al giusto Simeone\nil Cristo, luce per rivelarti alle genti,\nti supplichiamo di benedire ✠ questi ceri\ne di ascoltare le preghiere del tuo popolo\nche viene incontro a te con questi segni luminosi\ne con inni di lode;\nguidalo sulla via del bene,\nperché giunga alla luce che non ha fine.\nPer Cristo nostro Signore."),
                spoken("Tutti", "Amen."),
            ],
            "second": [
                spoken("C.", "Preghiamo.\nO Dio, vera luce, che crei e diffondi la luce eterna,\nriempi i cuori dei fedeli del fulgore della luce perenne,\nperché quanti nel tuo santo tempio sono illuminati\ndalla fiamma di questi ceri\ngiungano felicemente allo splendore della tua gloria.\nPer Cristo nostro Signore."),
                spoken("Tutti", "Amen."),
            ],
        },
        invitation=[
            rubric("Il sacerdote asperge le candele con l’acqua benedetta e senza dire nulla infonde l’incenso per la processione."),
            spoken("C.", "Andiamo in pace incontro al Signore."),
        ],
        chant_intro=rubric("Tutti portano le candele accese. Durante la processione si può cantare l’antifona con il cantico (Lc 2,29-32), l’antifona Adorna il tuo talamo o un altro canto adatto."),
        chants={
            "canticum": [
                spoken("Ant.", "Luce per rivelarti alle genti\ne gloria del tuo popolo, Israele."),
                spoken("V.", "Ora puoi lasciare, o Signore,\nche il tuo servo vada in pace,\nsecondo la tua parola."),
                spoken("V.", "Perché i miei occhi hanno visto la tua salvezza."),
                spoken("V.", "Preparata da te davanti a tutti i popoli."),
            ],
            "sion": [spoken("Ant.", "Adorna il tuo talamo, o Sion,\ne accogli Cristo Re;\nabbraccia Maria, vera porta del cielo:\nlei porta il Re della gloria,\nla vera luce nuova.\nVergine ella rimane\npur porgendo con le mani il Figlio,\ngenerato prima dell’aurora.\nSimeone lo accoglie tra le braccia\ne annuncia ai popoli:\n«Egli è il Signore della vita e della morte,\ne il Salvatore del mondo».")],
        },
    ),
    "VN": candles(
        "Sách lễ Rôma, ấn bản tiếng Việt lưu trong dự án",
        [1055, 1056],
        "Hình thức 1: Kiệu nến; giáo dân tụ họp ngoài nhà thờ chính. Chủ tế chào giáo dân như thường lệ và đọc:",
        "Hình thức 2: Nghi thức nhập lễ trọng thể; giáo dân tụ họp trong nhà thờ. Chủ tế đến nơi đã định ngoài cung thánh.",
        address=[
            spoken("CT.", "Anh chị em thân mến, cách đây bốn mươi ngày, chúng ta đã hân hoan cử hành lễ Chúa Cứu Thế giáng sinh. Hôm nay chúng ta mừng ngày Chúa Cứu Thế được Thân Mẫu và thánh Giu-se dâng cho Thiên Chúa Cha trong đền thánh.\nNhìn từ bên ngoài, ta thấy Người làm theo luật dạy, nhưng thực ra, qua biến cố này, Người đến gặp dân Người. Quả vậy, cụ già Si-mê-on và nữ ngôn sứ An-na, được Chúa Thánh Thần thúc đẩy, đã tới đền thánh. Cũng chính nhờ Chúa Thánh Thần soi sáng mà các ngài đã nhận ra em bé Giêsu chính là Chúa của mình và hoan hỷ loan báo cho những người khác.\nPhần chúng ta hôm nay cũng vậy, chúng ta đã được Chúa Thánh Thần quy tụ nơi đây, và chúng ta sẽ cùng nhau tiến về nhà Chúa gặp Ðức Ki-tô. Chắc chắn chúng ta sẽ gặp Người, sẽ nhận ra Người khi bẻ bánh, trong lúc đợi chờ Người trở lại vinh quang."),
        ],
        invocation=[
            rubric("Làm phép nến:"),
        ],
        prayers={
            "first": [
                spoken("CT.", "Lạy Chúa là nguồn ánh sáng thật và là Ðấng tạo thành ánh sáng. Chúa đã chỉ cho cụ già Si-mê-on nhận ra Ðức Ki-tô chính là ánh sáng soi đường cho dân ngoại. Chúng con tha thiết nài xin Chúa ban phúc lành mà ✠ thánh hoá những cây nến này. Xin nhận lời dân Chúa đang tụ họp, miệng ca mừng Thánh Danh, tay cầm đèn cháy sáng: Ước gì chúng con luôn thẳng đường ngay lối tiến đến cùng Ðức Ki-tô là ánh sáng chẳng bao giờ tàn lụi. Người hằng sống và hiển trị muôn đời."),
            ],
        },
        invitation=[
            rubric("Chủ tế thinh lặng rảy nước thánh. Chủ tế nhận nến và bắt đầu đi kiệu, ngài nói:"),
            spoken("CT.", "Chúng ta cùng an vui tiến bước để chào đón Chúa Ki-tô."),
        ],
    ),
}
