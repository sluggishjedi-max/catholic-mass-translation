"""Calendar-driven additions to the ordinary order."""
from _blessing_rites import ASHES, CANDLES

def rite(key, ko, en, **fields):
    return {"rite": key, "names": {"KR": ko, "EN": en}, **fields}


ASH_WEDNESDAY = {
    "id": "ash_wednesday", "easterOffset": -46, "color": "purple", "mergeDaily": True,
    "names": {"KR": "재의 수요일", "EN": "Ash Wednesday"},
    "omit": ["penitential", "gloria", "creed"],
    "include": ["reading2", "universal"],
    "insertRites": [
        {"rite": "blessing_and_distribution_of_ashes", "after": "homily", "names": {
                 "KR": "재의 축복과 재를 머리에 얹는 예식", "EN": "Blessing and Distribution of Ashes",
                 "VN": "Làm phép và xức tro", "LA": "Benedictio et impositio cinerum",
                 "IT": "Benedizione e imposizione delle ceneri",
             }},
    ],
    "riteData": ASHES,
}

PRESENTATION = {
    "id": "presentation_of_the_lord", "monthDay": "02-02", "color": "white", "mergeDaily": True,
    "names": {"KR": "주님 봉헌 축일", "EN": "The Presentation of the Lord"},
    "omit": ["greeting", "penitential", "kyrie"],
    "include": ["gloria"],
    "insertRites": [
        {
            "section": "candle_rites", "at": "start",
            "names": {"KR": "초 축복과 행렬", "EN": "Blessing of Candles and Procession",
                      "LA": "Benedictio candelarum et processio", "IT": "Benedizione delle candele e processione",
                      "VN": "Làm phép và kiệu nến"},
        },
        {
            "rite": "blessing_of_candles", "at": "start", "default": "procession", "inlineChoices": True,
            "names": {"KR": "예식 시작", "EN": "Beginning of the Rite",
                      "LA": "Initium ritus", "IT": "Inizio del rito", "VN": "Bắt đầu nghi thức"},
            "choices": {
                "procession": {"KR": "제1양식: 행렬", "EN": "First Form: Procession", "IT": "Prima forma: Processione",
                               "LA": "Forma prima: Processio", "VN": "Hình thức 1: Kiệu nến"},
                "solemn_entrance": {"KR": "제2양식: 성대한 입당", "EN": "Second Form: Solemn Entrance",
                                    "IT": "Seconda forma: Ingresso solenne", "LA": "Forma secunda: Introitus sollemnis",
                                    "VN": "Hình thức 2: Nghi thức nhập lễ trọng thể"},
            },
        },
        rite("candle_address", "촛불 점화와 권고", "Lighting the Candles and Address", at="start", optionalText=True),
        rite("candle_blessing_prayer", "초 축복 기도", "Blessing of the Candles", at="start", inlineChoices=True),
        rite("candle_processional_chant", "행렬", "Procession", at="start", inlineChoices=True),
    ],
    "riteData": CANDLES,
}

CORPUS_CHRISTI = {
    "id": "corpus_christi", "include": ["gloria", "creed"], "observedFeast": "corpus_christi", "dayOffset": 0, "color": "white", "mergeDaily": True,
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
        "LA": {"eucharistic_procession": {
            "source": {"edition": "De sacra communione et de cultu mysterii eucharistici extra Missam",
                       "reference": "https://www.iubilaeum2025.va/content/dam/iubilaeum2025/programmi-eventi/locandine/spiritualita-mariana/libretto/ENG_VEGLIA.pdf"},
            "variants": {"omit": {"lines": []}, "include": {"lines": [
                {"rubric": "Post processionem, ad benedictionem cum Sanctissimo Sacramento cantari potest hymnus eucharisticus."},
                {"sp": "P.", "text": "Tantum ergo Sacramentum\nveneremur cernui,\net antiquum documentum\nnovo cedat ritui;\npraestet fides supplementum\nsensuum defectui.\nGenitori Genitoque\nlaus et iubilatio,\nsalus, honor, virtus quoque\nsit et benedictio;\nprocedenti ab utroque\ncompar sit laudatio. Amen."},
                {"sp": "C.", "text": "Oremus. Deus, qui nobis sub sacramento mirabili passionis tuae memoriam reliquisti: tribue, quaesumus, ita nos Corporis et Sanguinis tui sacra mysteria venerari, ut redemptionis tuae fructum in nobis iugiter sentiamus. Qui vivis et regnas in saecula saeculorum."},
                {"sp": "P.", "text": "Amen."},
                {"rubric": "Benedictio cum Sanctissimo Sacramento, deinde repositio."},
            ]}},
        }},
    },
}

PENTECOST = {
    "id": "pentecost", "easterOffset": 49, "color": "red", "mergeDaily": True,
    "names": {"KR": "성령 강림 대축일", "EN": "Pentecost Sunday"},
    "include": ["Sequence"],
    "insertRites": [],
}

CELEBRATIONS = [ASH_WEDNESDAY, PRESENTATION, PENTECOST, CORPUS_CHRISTI]
