from _christmas import ES_CRIB_BLESSING
from common import country_profile

SPECIAL_LITURGIES = country_profile("ES")
SPECIAL_LITURGIES["vigils"].append({
    "id": "christmas_vigil",
    "monthDay": "12-24",
    "riteData": {"ES": {"christmas_crib": ES_CRIB_BLESSING}},
})
