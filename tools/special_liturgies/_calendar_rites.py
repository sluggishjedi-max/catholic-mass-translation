"""Calendar-driven additions to the ordinary order."""

def rite(key, ko, en, **fields):
    return {"rite": key, "names": {"KR": ko, "EN": en}, **fields}


ASH_WEDNESDAY = {
    "id": "ash_wednesday", "easterOffset": -46, "color": "purple", "mergeDaily": True,
    "names": {"KR": "재의 수요일", "EN": "Ash Wednesday"},
    "omit": ["penitential", "gloria", "creed"],
    "include": ["reading2", "universal"],
    "insertRites": [
        rite("blessing_and_distribution_of_ashes", "재의 축복과 재를 머리에 얹는 예식",
             "Blessing and Distribution of Ashes", after="homily"),
    ],
    "riteData": {
        "KR": {"blessing_and_distribution_of_ashes": {"lines": [
            {"rubric": "강론 뒤 사제는 재의 축복을 위한 기도를 권고한다. 모두 잠시 침묵하며 기도한다."},
            {"rubric": "사제는 재를 축복하고 말없이 성수를 뿌린다. 이어 신자들의 머리에 재를 얹는다."},
            {"sp": "✚", "text": "회개하고 복음을 믿어라."},
            {"rubric": "또는"},
            {"sp": "✚", "text": "사람아, 너는 먼지이니, 먼지로 돌아갈 것을 생각하여라."},
            {"rubric": "재를 얹는 동안 알맞은 노래를 부를 수 있다. 이어서 보편 지향 기도를 바친다."},
        ]}},
        "EN": {"blessing_and_distribution_of_ashes": {"lines": [
            # Roman Missal supplied with the project, PDF pp. 208–209.
            {"rubric": "After the homily, the priest stands with hands joined."},
            {"sp": "C.", "text": "Dear brethren (brothers and sisters), let us humbly ask God our Father that he be pleased to bless with the abundance of his grace these ashes, which we will put on our heads in penitence."},
            {"rubric": "After a brief prayer in silence, the priest continues with his hands extended."},
            {"sp": "C.", "text": "O God, who are moved by acts of humility and respond with forgiveness to works of penance, lend your merciful ear to our prayers and in your kindness pour out the grace of your blessing on your servants who are marked with these ashes, that, as they follow the Lenten observances, they may be worthy to come with minds made pure to celebrate the Paschal Mystery of your Son. Through Christ our Lord."},
            {"sp": "ALL", "text": "Amen."},
            {"rubric": "Or"},
            {"sp": "C.", "text": "O God, who desire not the death of sinners, but their conversion, mercifully hear our prayers and in your kindness be pleased to bless these ashes, which we intend to receive upon our heads, that we, who acknowledge we are but ashes and shall return to dust, may, through a steadfast observance of Lent, gain pardon for sins and newness of life after the likeness of your Risen Son. Who lives and reigns for ever and ever."},
            {"sp": "ALL", "text": "Amen."},
            {"rubric": "The priest sprinkles the ashes silently with holy water, then places them on each person's head."},
            {"sp": "C.", "text": "Repent, and believe in the Gospel."},
            {"rubric": "Or"},
            {"sp": "C.", "text": "Remember that you are dust, and to dust you shall return."},
            {"rubric": "An appropriate chant may accompany the distribution. The Universal Prayer follows."},
        ]}},
    },
}

PRESENTATION = {
    "id": "presentation_of_the_lord", "monthDay": "02-02", "color": "white", "mergeDaily": True,
    "names": {"KR": "주님 봉헌 축일", "EN": "The Presentation of the Lord"},
    "omit": ["greeting", "penitential", "kyrie"],
    "include": ["gloria"],
    "insertRites": [
        rite("blessing_of_candles", "초 축복과 행렬", "Blessing of Candles and Procession", at="start"),
    ],
    "riteData": {
        "KR": {"blessing_of_candles": {
            "choices": {"procession": {"KR": "제1양식: 행렬", "EN": "First Form: Procession"},
                        "solemn_entrance": {"KR": "제2양식: 성대한 입당", "EN": "Second Form: Solemn Entrance"}},
            "variants": {
                "procession": {"lines": [
                    {"rubric": "신자들은 성당 밖이나 정한 장소에서 촛불을 켠다. 따름 노래에 이어 사제는 십자 성호를 긋고 인사와 권고를 한다."},
                    {"rubric": "사제는 초를 축복하고 성수를 뿌린다. 모두 촛불을 들고 성당으로 행렬하며 노래한다."},
                ]},
                "solemn_entrance": {"lines": [
                    {"rubric": "신자들은 성당 안에서 촛불을 켠다. 사제는 정해진 자리에서 인사하고 권고한 뒤 초를 축복한다."},
                    {"rubric": "사제와 봉사자들은 제대를 향해 행렬한다. 이어 대영광송과 본기도를 바친다."},
                ]},
            },
        }},
        "EN": {"blessing_of_candles": {"variants": {
            "procession": {"lines": [
                {"rubric": "The faithful light their candles at the place of assembly. After the chant, the priest makes the Sign of the Cross, greets the people and gives the invitation."},
                {"rubric": "The priest blesses the candles."},
                {"sp": "C.", "text": "O God, true light, who create light eternal, spreading it far and wide, pour, we pray, into the hearts of the faithful the brilliance of perpetual light, so that all who are brightened in your holy temple by the splendor of these candles may happily reach the light of your glory. Through Christ our Lord."},
                {"sp": "ALL", "text": "Amen."},
                {"rubric": "The priest sprinkles the candles with holy water. The procession goes to the church with lighted candles and singing."},
            ]},
            "solemn_entrance": {"lines": [
                {"rubric": "The faithful light their candles in the church. The priest greets the people, gives the invitation, and blesses the candles at the appointed place."},
                {"rubric": "The priest and ministers process to the altar. The Gloria and Collect follow."},
            ]},
        }}},
    },
}

CORPUS_CHRISTI = {
    "id": "corpus_christi", "include": ["gloria", "creed"], "editableParts": ["Sequence"], "observedFeast": "corpus_christi", "dayOffset": 0, "color": "white", "mergeDaily": True,
    "names": {"KR": "지극히 거룩하신 그리스도의 성체 성혈 대축일", "EN": "The Most Holy Body and Blood of Christ"},
    "insertRites": [
        rite("eucharistic_procession", "성체 행렬", "Eucharistic Procession", after="prayer_after", **{
            "choices": {"omit": {"KR": "행렬 생략", "EN": "Without procession"},
                        "include": {"KR": "성체 행렬 거행", "EN": "With procession"}},
            "default": "omit",
        }),
    ],
    "omitWhen": {part: {"eucharistic_procession": ["include"]} for part in ("announcement", "blessing", "dismissal", "final_song")},
    "riteData": {
        "KR": {"eucharistic_procession": {"variants": {"omit": {"lines": []}, "include": {"lines": [
            {"rubric": "영성체 후 기도에 이어 성체를 현시하고 분향한다. 성체를 모시고 행렬한다."},
            {"rubric": "행렬 뒤 성체 강복을 하고 성체를 감실에 모신다."},
        ]}}}},
        "EN": {"eucharistic_procession": {"variants": {"omit": {"lines": []}, "include": {"lines": [
            {"rubric": "After the Prayer after Communion, the Blessed Sacrament is exposed and incensed. The procession follows."},
            {"rubric": "After the procession, Benediction is given and the Blessed Sacrament is reposed."},
        ]}}}},
    },
}

PENTECOST = {
    "id": "pentecost", "easterOffset": 49, "color": "red", "mergeDaily": True,
    "names": {"KR": "성령 강림 대축일", "EN": "Pentecost Sunday"},
    "include": ["Sequence"],
    "editableParts": ["Sequence"],
    "insertRites": [],
}

CELEBRATIONS = [ASH_WEDNESDAY, PRESENTATION, PENTECOST, CORPUS_CHRISTI]
