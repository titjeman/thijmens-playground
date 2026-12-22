// Steden met plek en tijdzone. Bron: GeoNames (CC BY 4.0), gemaakt met sterren-dev/steden.py. Niet met de hand wijzigen.
// naam|naam in het Engels als die anders is|land|breedte|lengte|tijdzone (nummer in ZONES), grootste stad eerst
const STEDEN=`Shanghai||CN|31.22|121.46|176
Peking|Beijing|CN|39.91|116.40|176
Guangzhou||CN|23.12|113.25|176
Kinshasa||CD|-4.33|15.31|28
Istanbul||TR|41.01|28.95|224
Lagos||NG|6.45|3.39|29
Ho Chi Minh City||VN|10.82|106.63|152
Chengdu||CN|30.67|104.07|176
Lahore||PK|31.56|74.35|159
Mumbai||IN|19.07|72.88|161
São Paulo||BR|-23.55|-46.64|119
Mexico-Stad|Mexico City|MX|19.43|-99.13|102
Karachi||PK|24.86|67.01|159
Tianjin||CN|39.14|117.18|176
Wuhan||CN|30.58|114.27|176
Moskou|Moscow|RU|55.75|37.62|237
Dhaka||BD|23.71|90.41|147
Seoel|Seoul|KR|37.57|126.98|175
Tokio|Tokyo|JP|35.69|139.69|183
Dongguan||CN|23.02|113.75|176
Caïro|Cairo|EG|30.06|31.25|12
Xi’an||CN|34.26|108.93|176
Johannesburg||ZA|-26.20|28.04|23
Nanjing||CN|32.06|118.78|176
Hangzhou||CN|30.29|120.16|176
Londen|London|GB|51.51|-0.13|230
New York||US|40.71|-74.01|107
Jakarta||ID|-6.21|106.85|154
Bengaluru||IN|12.97|77.59|161
Hanoi||VN|21.02|105.84|141
Taipei||TW|25.05|121.53|178
Lima||PE|-12.04|-77.03|93
Bogotá||CO|4.61|-74.08|64
Chongqing||CN|29.56|106.56|176
Hong Kong||HK|22.28|114.17|153
Bagdad|Baghdad|IQ|33.34|44.40|138
Wuzhong||CN|37.99|106.20|176
Qingdao||CN|36.06|120.38|176
Teheran|Tehran|IR|35.69|51.42|181
Shenyang||CN|41.79|123.43|176
Hyderabad||IN|17.38|78.46|161
Rio de Janeiro||BR|-22.91|-43.18|119
Suzhou||CN|31.30|120.60|176
Ahmedabad||IN|23.03|72.59|161
Sydney||AU|-33.87|151.21|207
Singapore||SG|1.29|103.85|177
Melbourne||AU|-37.81|144.96|205
Sint-Petersburg|Saint Petersburg|RU|59.94|30.31|237
Alexandria||EG|31.20|29.92|12
Harbin||CN|45.75|126.65|176
Bangkok||TH|13.75|100.50|141
Hefei||CN|31.86|117.28|176
Dalian||CN|38.91|121.60|176
Kano||NG|12.00|8.52|29
Santiago||CL|-33.46|-70.65|117
Kaapstad|Cape Town|ZA|-33.93|18.42|23
Peshawar||PK|34.01|71.58|159
Changchun||CN|43.88|125.32|176
Jeddah||SA|21.49|39.19|174
Chennai||IN|13.09|80.28|161
Calcutta|Kolkata|IN|22.56|88.36|161
Xiamen||CN|24.48|118.08|176
Surat||IN|21.20|72.83|161
Kaboel|Kabul|AF|34.53|69.17|157
Nairobi||KE|-1.28|36.82|41
Jinan||CN|36.67|117.00|176
Taiyuan||CN|37.87|112.56|176
Zhengzhou||CN|34.76|113.65|176
Bamako||ML|12.61|-7.98|5
Riyad|Riyadh|SA|24.69|46.72|174
Chattogram||BD|22.34|91.83|147
Addis Abeba|Addis Ababa|ET|9.02|38.75|2
Los Angeles||US|34.05|-118.24|94
Dubai||AE|25.08|55.31|149
Casablanca||MA|33.59|-7.61|13
Ibadan||NG|7.38|3.91|29
Ankara||TR|39.92|32.85|224
Berlijn|Berlin|DE|52.52|13.41|212
Durban||ZA|-29.86|31.03|23
Busan||KR|35.10|129.03|175
Madrid||ES|40.42|-3.70|232
Pyongyang||KP|39.03|125.75|172
Pune||IN|18.52|73.86|161
Bursa||TR|40.20|29.06|224
Jaipur||IN|26.92|75.79|161
Ürümqi||CN|43.80|87.60|185
Surabaya||ID|-7.25|112.75|154
Caracas||VE|10.49|-66.88|66
Kiev|Kyiv|UA|50.45|30.52|227
İzmir||TR|38.41|27.14|224
Buenos Aires||AR|-34.61|-58.38|54
Taichung||TW|24.15|120.68|178
Kanpur||IN|26.47|80.35|161
Toronto||CA|43.71|-79.40|128
Quito||EC|-0.23|-78.52|83
Brisbane||AU|-27.47|153.03|202
Luanda||AO|-8.84|13.23|32
Osaka||JP|34.69|135.50|183
Guayaquil||EC|-2.20|-79.89|83
Belo Horizonte||BR|-19.92|-43.94|119
Salvador||BR|-12.98|-38.49|60
Abuja||NG|9.06|7.50|29
Chicago||US|41.85|-87.65|69
Dakar||SN|14.69|-17.44|15
Haiphong||VN|20.86|106.68|141
Mogadishu||SO|2.04|45.34|39
Bandung||ID|-6.92|107.61|154
Medan||ID|3.58|98.67|154
Lucknow||IN|26.84|80.92|161
Ouagadougou||BF|12.37|-1.53|45
Nagpur||IN|21.15|79.08|161
Fortaleza||BR|-3.72|-38.54|78
Cali||CO|3.43|-76.52|64
Perth||AU|-31.95|115.86|206
Daegu||KR|35.87|128.59|175
Algiers||DZ|36.73|3.09|3
Bakoe|Baku|AZ|40.38|49.89|140
Nagoya||JP|35.18|136.91|183
Rome||IT|41.89|12.51|243
Houston||US|29.76|-95.36|69
Mashhad||IR|36.30|59.61|181
Gaziantep||TR|37.06|37.38|224
Lubumbashi||CD|-11.66|27.48|33
Manaus||BR|-3.10|-60.02|98
Lusaka||ZM|-15.41|28.29|34
Brasília||BR|-15.78|-47.93|119
Santo Domingo||DO|18.47|-69.89|118
Lomé||TG|6.13|1.22|31
Havana||CU|23.13|-82.38|86
Parijs|Paris|FR|48.85|2.35|239
Coimbatore||IN|11.01|76.97|161
Pretoria||ZA|-25.74|28.19|23
Córdoba||AR|-31.41|-64.19|55
Al Mawşil al Jadīdah||IQ|36.33|43.11|138
La Paz||BO|-16.50|-68.15|92
Medellín||CO|6.25|-75.57|64
Indore||IN|22.72|75.83|161
Brazzaville||CG|-4.27|15.28|10
Tasjkent|Tashkent|UZ|41.26|69.22|179
Almaty||KZ|43.25|76.91|135
Khartoem|Khartoum|SD|15.55|32.53|26
Hamburg||DE|53.55|9.99|212
Sapporo||JP|43.07|141.35|183
Accra||GH|5.56|-0.20|1
Curitiba||BR|-25.43|-49.27|119
Sanaa||YE|15.35|44.21|134
Conakry||GN|9.54|-13.68|14
Tijuana||MX|32.50|-117.00|127
Beiroet|Beirut|LB|33.89|35.50|142
Boekarest|Bucharest|RO|44.43|26.11|215
Kakamega||KE|0.28|34.75|41
Davao||PH|7.07|125.61|166
Diyarbakır||TR|37.91|40.22|224
Santa Cruz de la Sierra||BO|-17.79|-63.18|92
Vadodara||IN|22.30|73.21|161
Abu Dhabi||AE|24.45|54.40|149
Palembang||ID|-2.92|104.75|154
Bhopal||IN|23.25|77.40|161
Montréal||CA|45.51|-73.59|128
Maracaibo||VE|10.64|-71.61|66
Minsk||BY|53.90|27.57|235
Boedapest|Budapest|HU|47.50|19.04|216
Rasapūdipalem||IN|17.73|83.32|161
Warschau|Warsaw|PL|52.23|21.01|255
Puebla||MX|19.05|-98.21|102
Wenen|Vienna|AT|48.21|16.37|253
Barcelona||ES|41.39|2.16|232
Patna||IN|25.59|85.14|161
Kallakurichi||IN|11.73|78.96|161
Kampala||UG|0.32|32.58|25
Rabat||MA|34.01|-6.83|13
Recife||BR|-8.05|-34.88|116
Phoenix||US|33.45|-112.07|111
Novosibirsk||RU|55.02|82.93|169
Fukuoka||JP|33.60|130.42|183
Manila||PH|14.60|120.98|166
Santiago de Querétaro||MX|20.59|-100.39|102
León de los Aldama||MX|21.12|-101.68|102
Makkah||SA|21.43|39.83|174
Philadelphia||US|39.95|-75.16|107
Phnom Penh||KH|11.56|104.92|171
Damascus||SY|33.51|36.29|146
Auckland||NZ|-36.85|174.76|269
Isfahan||IR|32.65|51.67|181
Astana||KZ|51.18|71.45|135
Harare||ZW|-17.83|31.05|22
Monrovia||LR|6.30|-10.80|40
Goiânia||BR|-16.68|-49.25|119
San Antonio||US|29.42|-98.49|69
Stockholm||SE|59.33|18.07|248
Ciudad Juárez||MX|31.72|-106.46|70
München|Munich|DE|48.14|11.58|212
Belém||BR|-1.46|-48.50|62
Jekaterinenburg|Yekaterinburg|RU|56.86|60.62|190
Porto Alegre||BR|-30.03|-51.23|119
Asunción||PY|-25.29|-57.65|59
Zapopan||MX|20.72|-103.39|102
Kuala Lumpur||MY|3.14|101.69|162
Kathmandu||NP|27.70|85.32|160
Tabriz||IR|38.08|46.29|181
Kharkiv||UA|49.98|36.25|227
Milaan|Milan|IT|45.46|9.19|243
N'Djamena||TD|12.11|15.04|42
Antananarivo||MG|-18.91|47.54|258
Douala||CM|4.05|9.70|18
Antalya||TR|36.91|30.70|224
Dallas||US|32.78|-96.81|69
Niamey||NE|13.51|2.11|43
Calgary||CA|51.05|-114.09|76
Tripoli||LY|32.89|13.19|48
Amman||JO|31.96|35.95|136
Budta||PH|7.20|124.44|166
Belgrado|Belgrade|RS|44.80|20.47|211
Montevideo||UY|-34.90|-56.19|104
Nizjni Novgorod|Nizhny Novgorod|RU|56.33|44.00|237
Maputo||MZ|-25.97|32.58|36
Kazan||RU|55.79|49.12|237
Port-au-Prince||HT|18.54|-72.34|112
Barranquilla||CO|10.97|-74.78|64
Chelyabinsk||RU|55.16|61.43|190
Mérida||MX|20.97|-89.62|101
Hiroshima||JP|34.40|132.45|183
Shymkent||KZ|42.31|69.60|135
Arequipa||PE|-16.40|-71.54|93
Fes||MA|34.03|-5.00|13
Nouakchott||MR|18.09|-15.98|44
Omsk||RU|54.99|73.37|170
Praag|Prague|CZ|50.09|14.42|241
Birmingham||GB|52.48|-1.90|230
Kopenhagen|Copenhagen|DK|55.68|12.57|218
Sofia||BG|42.70|23.32|247
Jerevan|Yerevan|AM|40.18|44.51|191
Kigali||RW|-1.95|30.06|27
Lilongwe||MW|-13.97|33.79|9
Sendai||JP|38.27|140.87|183
Oslo||NO|59.91|10.75|238
Gqeberha||ZA|-33.96|25.61|23
Tbilisi||GE|41.69|44.83|180
Tangier||MA|35.77|-5.80|13
Maceió||BR|-9.67|-35.74|96
Campinas||BR|-22.91|-47.06|119
Asjchabad|Ashgabat|TM|37.95|58.38|137
Keulen|Cologne|DE|50.93|6.95|212
Dublin||IE|53.33|-6.25|219
Brussel|Brussels|BE|50.85|4.35|214
Ottawa||CA|45.41|-75.70|128
Edmonton||CA|53.55|-113.47|76
Odesa||UA|46.49|30.74|227
Jacksonville||US|30.33|-81.66|107
San Jose||US|37.34|-121.89|94
Marrakesh||MA|31.63|-8.00|13
Guatemala-Stad|Guatemala City|GT|14.64|-90.51|82
Austin||US|30.27|-97.74|69
Managua||NI|12.13|-86.25|97
Jeruzalem|Jerusalem|IL|31.77|35.22|156
Dnipro||UA|48.47|35.04|227
Rosario||AR|-32.95|-60.64|55
Kingston||JM|18.00|-76.79|89
Nay Pyi Taw||MM|19.75|96.13|189
Columbus||US|39.96|-83.00|107
Charlotte||US|35.23|-80.84|107
Napels|Naples|IT|40.85|14.27|243
Donetsk||UA|48.02|37.80|227
Bisjkek|Bishkek|KG|42.87|74.59|143
Cancún||MX|21.17|-86.85|65
Indianapolis||US|39.77|-86.16|88
Marseille||FR|43.30|5.38|239
Rotterdam||NL|51.92|4.48|208
Tegucigalpa||HN|14.08|-87.21|126
Turijn|Turin|IT|45.07|7.69|243
Libreville||GA|0.39|9.45|30
Ulaanbaatar||MN|47.91|106.88|184
Vientiane||LA|17.97|102.60|186
Pietermaritzburg||ZA|-29.62|30.39|23
San Francisco||US|37.77|-122.42|94
Valencia||ES|39.47|-0.38|232
Kraków||PL|50.06|19.94|255
Bangui||CF|4.36|18.55|6
Hermosillo||MX|29.09|-110.97|87
Oran||DZ|35.70|-0.64|3
Freetown||SL|8.49|-13.24|20
Niigata||JP|37.92|139.04|183
Masqat|Muscat|OM|23.58|58.41|167
Hamamatsu||JP|34.70|137.73|183
Seattle||US|47.61|-122.33|94
Dodoma||TZ|-6.17|35.74|16
Ipoh||MY|4.58|101.08|162
Winnipeg||CA|49.88|-97.15|132
Riga||LV|56.95|24.11|242
Amsterdam||NL|52.37|4.89|208
Denver||US|39.74|-104.98|73
Zanzibar||TZ|-6.16|39.20|16
Sarajevo||BA|43.85|18.36|245
Tunis||TN|36.82|10.17|49
Washington||US|38.90|-77.04|107
Nashville||US|36.17|-86.78|69
Zaragoza||ES|41.66|-0.88|232
Sevilla|Seville|ES|37.38|-5.97|232
Oklahoma City||US|35.47|-97.52|69
Doesjanbe|Dushanbe|TJ|38.54|68.78|150
Wrocław||PL|51.10|17.03|255
Denpasar||ID|-8.65|115.22|165
Athene|Athens|GR|37.98|23.73|210
Zagreb||HR|45.81|15.98|256
Vancouver||CA|49.25|-123.12|130
Helsinki||FI|60.17|24.94|222
Boston||US|42.36|-71.06|107
Portland||US|45.52|-122.68|94
Frankfurt||DE|50.12|8.68|212
Macau||MO|22.20|113.55|164
Palermo||IT|38.12|13.36|243
Colombo||LK|6.94|79.85|145
Detroit||US|42.33|-83.05|74
Las Vegas||US|36.17|-115.14|94
New South Memphis||US|35.09|-90.06|69
Łódź||PL|51.77|19.47|255
Chisinau||MD|47.01|28.86|217
Djibouti||DJ|11.59|43.15|17
Glasgow||GB|55.87|-4.26|230
Louisville||US|38.25|-85.76|90
Stuttgart||DE|48.78|9.18|212
Gothenburg||SE|57.71|11.97|248
Vladivostok||RU|43.11|131.87|187
Islamabad||PK|33.72|73.04|159
Mar del Plata||AR|-38.00|-57.56|54
Essen||DE|51.46|7.01|212
Málaga||ES|36.72|-4.42|232
Baltimore||US|39.29|-76.61|107
Genua|Genoa|IT|44.40|8.94|243
Manchester||GB|53.48|-2.24|230
Dresden||DE|51.05|13.74|212
Albuquerque||US|35.08|-106.65|73
Asmara||ER|15.34|38.93|4
Milwaukee||US|43.04|-87.91|69
Sheffield||GB|53.38|-1.47|230
Santiago de Cuba||CU|20.02|-75.82|86
Pristina||XK|42.67|21.17|211
San Miguel de Tucumán||AR|-26.82|-65.21|56
Bremen||DE|53.08|8.81|212
Tucson||US|32.22|-110.93|111
Vilnius||LT|54.69|25.28|254
Fresno||US|36.75|-119.77|94
Poznań||PL|52.41|16.93|255
Antwerp||BE|51.22|4.40|214
San Salvador||SV|13.69|-89.19|77
Sacramento||US|38.58|-121.49|94
Lyon||FR|45.75|4.85|239
Lissabon|Lisbon|PT|38.73|-9.15|228
Nuremberg||DE|49.45|11.08|212
Hannover|Hanover|DE|52.37|9.73|212
Edinburgh||GB|55.95|-3.20|230
Toulouse||FR|43.60|1.44|239
Atlanta||US|33.75|-84.39|107
Leipzig||DE|51.34|12.37|212
Gdańsk||PL|54.35|18.65|255
Miami||US|25.77|-80.19|107
Omaha||US|41.26|-95.94|69
Raleigh||US|35.77|-78.64|107
Bristol||GB|51.46|-2.60|230
Kansas City||US|39.10|-94.58|69
Kaliningrad||RU|54.71|20.51|226
Skopje||MK|42.00|21.43|246
Den Haag|The Hague|NL|52.08|4.30|208
Murcia||ES|37.99|-1.13|232
Halifax||CA|44.64|-63.58|85
Colorado Springs||US|38.83|-104.82|73
Virginia Beach||US|36.85|-75.98|107
Juba||SS|4.85|31.58|24
Bissau||GW|11.86|-15.60|8
Palma||ES|39.57|2.65|232
Tel Aviv||IL|32.08|34.78|156
Goma||CD|-1.67|29.23|33
Cusco||PE|-13.53|-71.97|93
East Jerusalem||PS|31.78|35.23|151
Bratislava||SK|48.15|17.11|213
Christchurch||NZ|-43.53|172.63|269
Tirana||AL|41.33|19.82|250
San Juan||PR|18.47|-66.11|114
Zürich||CH|47.37|8.55|257
Tampa||US|27.95|-82.46|107
Jayapura||ID|-2.53|140.72|155
Panama City||PA|8.99|-79.52|109
Bologna||IT|44.49|11.34|243
Tallinn||EE|59.44|24.75|249
Windhoek||NA|-22.56|17.08|50
Las Palmas de Gran Canaria||ES|28.10|-15.42|194
Wellington||NZ|-41.29|174.78|269
Brno||CZ|49.20|16.61|241
Iaşi||RO|47.17|27.60|215
Utrecht||NL|52.09|5.12|208
Leicester||GB|52.64|-1.13|230
Canberra||AU|-35.28|149.13|207
Florence||IT|43.78|11.25|243
Maseru||LS|-29.32|27.48|37
Honolulu||US|21.31|-157.86|275
Belfast||GB|54.60|-5.93|230
Doha||QA|25.29|51.53|173
Nice||FR|43.70|7.27|239
San José||CR|9.93|-84.08|71
Bielefeld||DE|52.03|8.53|212
Birkenhead||GB|53.39|-3.01|230
Nantes||FR|47.22|-1.55|239
Reading||GB|51.46|-0.97|230
New Delhi||IN|28.62|77.21|161
Bari||IT|41.12|16.87|243
Kingston upon Hull||GB|53.74|-0.34|230
Catania||IT|37.49|15.07|243
Münster||DE|51.96|7.63|212
Mannheim||DE|49.49|8.47|212
Graz||AT|47.07|15.44|253
Augsburg||DE|48.37|10.90|212
Swansea||GB|51.62|-3.94|230
Moermansk|Murmansk|RU|68.97|33.10|237
Bergen||NO|60.39|5.32|238
Anchorage||US|61.22|-149.90|51
Århus||DK|56.16|10.21|218
Karlsruhe||DE|49.01|8.40|212
Port Moresby||PG|-9.48|147.15|285
Yamoussoukro||CI|6.82|-5.28|0
Straatsburg|Strasbourg|FR|48.58|7.75|239
Ljubljana||SI|46.05|14.51|229
Bordeaux||FR|44.84|-0.58|239
Gent|Ghent|BE|51.05|3.72|214
Porto-Novo||BJ|6.50|2.60|46
Tampere||FI|61.50|23.79|222
Hobart||AU|-42.88|147.33|204
Montpellier||FR|43.61|3.88|239
Gaborone||BW|-24.65|25.91|21
Groningen||NL|53.22|6.57|208
Rijsel|Lille|FR|50.63|3.06|239
Podgorica||ME|42.44|19.26|240
Eindhoven||NL|51.44|5.48|208
Jakoetsk|Yakutsk|RU|62.03|129.72|188
Georgetown||GY|6.80|-58.16|84
Granada||ES|37.19|-3.61|232
Nassau||BS|25.06|-77.34|106
Rennes||FR|48.11|-1.67|239
Sucre||BO|-19.03|-65.26|92
Cork||IE|51.90|-8.47|219
Paramaribo||SR|5.87|-55.17|110
Tilburg||NL|51.56|5.09|208
Trondheim||NO|63.43|10.40|238
Santa Cruz de Tenerife||ES|28.47|-16.25|194
Hurghada||EG|27.26|33.81|12
Linz||AT|48.31|14.29|253
Debrecen||HU|47.53|21.62|216
Genève|Geneva|CH|46.20|6.15|257
Nicosia||CY|35.17|33.35|168
Charleroi||BE|50.41|4.44|214
Reims||FR|49.27|4.03|239
Laayoune||EH|27.14|-13.19|19
Luik|Liège|BE|50.63|5.57|214
Le Havre||FR|49.49|0.11|239
Breda||NL|51.59|4.78|208
Petropavlovsk-Kamtsjatski|Petropavlovsk-Kamchatsky|RU|53.06|158.63|158
Odense||DK|55.40|10.39|218
Basel||CH|47.56|7.57|257
Nijmegen||NL|51.84|5.85|208
Uppsala||SE|59.86|17.64|248
Almere||NL|52.37|5.21|208
Saint-Étienne||FR|45.43|4.39|239
Calama||CL|-22.46|-68.92|117
Haarlem||NL|52.38|4.64|208
Arnhem||NL|51.98|5.91|208
's-Hertogenbosch||NL|51.70|5.30|208
Port Louis||MU|-20.16|57.50|265
Saint-Denis||RE|-20.88|55.45|267
La Serena||CL|-29.91|-71.25|117
Enschede||NL|52.22|6.90|208
Cairns||AU|-16.92|145.77|202
Dili||TL|-8.56|125.57|148
Split||HR|43.51|16.44|256
Cagliari||IT|39.23|9.12|243
Manama||BH|26.23|50.59|139
Zaanstad||NL|52.45|4.81|208
Amersfoort||NL|52.16|5.39|208
Darwin||AU|-12.46|130.84|203
Praia||CV|14.93|-23.51|195
Heraklion||GR|35.33|25.14|210
Apeldoorn||NL|52.21|5.97|208
Dunedin||NZ|-45.87|170.50|269
Hoofddorp||NL|52.30|4.69|208
Innsbruck||AT|47.26|11.39|253
Zwolle||NL|52.51|6.09|208
Chiang Mai||TH|18.79|98.98|141
Willemstad||CW|12.12|-68.89|72
Leeuwarden||NL|53.20|5.81|208
Maastricht||NL|50.85|5.69|208
Bern||CH|46.95|7.45|257
Leiden||NL|52.16|4.49|208
Dordrecht||NL|51.81|4.67|208
Reykjavik||IS|64.14|-21.90|198
Brugge||BE|51.21|3.22|214
Punta Arenas||CL|-53.16|-70.91|115
Zoetermeer||NL|52.06|4.49|208
Namen|Namur|BE|50.47|4.87|214
St. John's||CA|47.56|-52.71|121
Bolzano||IT|46.49|11.34|243
Funchal||PT|32.67|-16.93|197
Male||MV|4.18|73.51|264
Venlo||NL|51.37|6.17|208
Leuven||BE|50.88|4.70|214
Thimphu||BT|27.47|89.64|182
Bridgetown||BB|13.11|-59.62|61
Deventer||NL|52.26|6.16|208
Mons||BE|50.45|3.95|214
Delft||NL|52.01|4.36|208
Alkmaar||NL|52.63|4.75|208
Heerlen||NL|50.88|5.98|208
Nouméa||NC|-22.27|166.45|280
Fort-de-France||MQ|14.60|-61.07|100
Hilversum||NL|52.22|5.18|208
Hengelo||NL|52.27|6.79|208
Purmerend||NL|52.51|4.96|208
Lelystad||NL|52.51|5.47|208
Amstelveen||NL|52.30|4.86|208
Phuket||TH|7.89|98.40|141
Roosendaal||NL|51.53|4.47|208
Hasselt||BE|50.93|5.34|214
Aalst||BE|50.94|4.04|214
Mechelen||BE|51.03|4.48|214
Suva||FJ|-18.14|178.43|271
Luxemburg|Luxembourg|LU|49.61|6.13|231
La Louvière||BE|50.49|4.19|214
Oss||NL|51.77|5.52|208
Mbabane||SZ|-26.32|31.13|38
Spijkenisse||NL|51.84|4.33|208
Moroni||KM|-11.70|43.26|261
Helmond||NL|51.48|5.66|208
Kortrijk||BE|50.83|3.26|214
Vlaardingen||NL|51.91|4.34|208
Gouda||NL|52.02|4.71|208
Faro||PT|37.02|-7.93|228
Flagstaff||US|35.20|-111.65|111
Alphen aan den Rijn||NL|52.13|4.66|208
Hoorn||NL|52.64|5.06|208
Assen||NL|53.00|6.56|208
Ede||NL|52.03|5.66|208
Bergen op Zoom||NL|51.49|4.29|208
Rovaniemi||FI|66.50|25.69|222
Gitega||BI|-3.43|29.92|11
Bandar Seri Begawan||BN|4.89|114.94|144
Cayenne||GF|4.94|-52.33|67
Nieuwegein||NL|52.03|5.08|208
Veenendaal||NL|52.03|5.56|208
Zeist||NL|52.09|5.23|208
Koeweit-Stad|Kuwait City|KW|29.37|47.97|163
Den Helder||NL|52.96|4.76|208
Hardenberg||NL|52.58|6.62|208
Emmen||NL|52.78|6.91|208
Ushuaia||AR|-54.81|-68.32|57
Honiara||SB|-9.43|159.95|273
Rhodos|Rhodes|GR|36.44|28.22|210
Mamoudzou||YT|-12.78|45.23|266
Ajaccio||FR|41.92|8.74|239
São Tomé||ST|0.34|6.73|47
Oosterhout||NL|51.65|4.86|208
Saint John’s||AG|17.12|-61.84|53
Venetië|Venice|IT|45.44|12.33|243
Doetinchem||NL|51.97|6.29|208
Ibiza||ES|38.91|1.43|232
Port of Spain||TT|10.67|-61.52|113
Kampen||NL|52.55|5.91|208
Saipan||MP|15.21|145.75|287
Inverness||GB|57.48|-4.22|230
Middelburg||NL|51.50|3.61|208
Dededo Village||GU|13.52|144.84|274
Hilo||US|19.73|-155.09|275
Heerenveen||NL|52.96|5.92|208
Tromsø||NO|69.65|18.96|238
Apia||WS|-13.83|-171.77|268
Tarawa||KI|1.33|172.98|289
Hoogeveen||NL|52.72|6.48|208
Kailua||US|21.40|-157.74|275
Banjul||GM|13.45|-16.58|7
Port-Vila||VU|-17.74|168.31|270
Monaco||MC|43.74|7.42|236
Fairbanks||US|64.84|-147.72|51
Oranjestad||AW|12.52|-70.03|58
Winterswijk||NL|51.97|6.72|208
George Town||KY|19.29|-81.37|68
Whitehorse||CA|60.72|-135.05|131
Saint Helier||JE|49.19|-2.10|225
Terneuzen||NL|51.34|3.83|208
Rijssen||NL|52.31|6.52|208
Dubrovnik||HR|42.64|18.11|256
Gibraltar||GI|36.14|-5.35|220
Papeete||PF|-17.53|-149.57|288
Douglas||IM|54.15|-4.48|223
Alice Springs||AU|-23.70|133.88|203
Majuro||MH|7.09|171.38|276
Wierden||NL|52.36|6.59|208
Kingstown||VC|13.16|-61.23|125
Victoria||SC|-4.62|55.46|263
Nuku‘alofa||TO|-21.14|-175.20|290
Andorra la Vella||AD|42.51|1.52|209
Yellowknife||CA|62.45|-114.37|76
Ponta Delgada||PT|37.74|-25.67|192
Katwijk||NL|52.20|4.40|208
Castries||LC|14.00|-61.01|123
Charlotte Amalie||VI|18.34|-64.93|124
Akureyri||IS|65.68|-18.09|198
Kiruna||SE|67.86|20.23|248
Roseau||DM|15.30|-61.39|75
Saint Peter Port||GG|49.46|-2.54|221
Nuuk||GL|64.18|-51.72|108
Belmopan||BZ|17.25|-88.76|63
Avarua||CK|-21.21|-159.78|286
Tórshavn||FO|62.01|-6.77|196
Basseterre||KN|17.30|-62.72|122
Pago Pago||AS|-14.28|-170.70|281
Basse-Terre||GP|16.00|-61.73|81
Mariehamn||AX|60.10|19.93|234
Kralendijk||BQ|12.15|-68.27|91
Road Town||VG|18.43|-64.62|129
Saint George's||GD|12.05|-61.75|80
Palikir||FM|6.92|158.16|284
Valletta||MT|35.90|14.51|233
Funafuti||TV|-8.52|179.19|272
Saint-Pierre||PM|46.78|-56.18|103
Gustavia||BL|17.90|-62.85|120
Marigot||MF|18.07|-63.08|99
Vaduz||LI|47.14|9.52|251
San Marino||SM|43.94|12.45|244
Cockburn Town||TC|21.46|-71.14|79
Longyearbyen||SJ|78.22|15.65|133
Stanley||FK|-51.69|-57.86|201
The Valley||AI|18.22|-63.06|52
Ciudad de la Paz||GQ|1.59|10.82|35
Philipsburg||SX|18.03|-63.05|95
Mata-Utu||WF|-13.28|-176.17|291
Yaren||NR|-0.55|166.93|277
Hagåtña||GU|13.48|144.75|274
Hamilton||BM|32.29|-64.78|193
Kingston||NF|-29.05|167.97|279
Vatican City||VA|41.90|12.45|252
Jamestown||SH|-15.92|-5.72|200
Alofi||NU|-19.05|-169.92|278
Flying Fish Cove||CX|-10.42|105.68|259
West Island||CC|-12.16|96.82|260
Adamstown||PN|-25.07|-130.10|283
Port-aux-Français||TF|-49.35|70.22|262
Grytviken||GS|-54.28|-36.51|199
Plymouth||MS|16.71|-62.21|105
Ngerulmud||PW|7.50|134.62|282`,
ZONES=`Africa/Abidjan|Africa/Accra|Africa/Addis_Ababa|Africa/Algiers|Africa/Asmara|Africa/Bamako|Africa/Bangui|Africa/Banjul|Africa/Bissau|Africa/Blantyre|Africa/Brazzaville|Africa/Bujumbura|Africa/Cairo|Africa/Casablanca|Africa/Conakry|Africa/Dakar|Africa/Dar_es_Salaam|Africa/Djibouti|Africa/Douala|Africa/El_Aaiun|Africa/Freetown|Africa/Gaborone|Africa/Harare|Africa/Johannesburg|Africa/Juba|Africa/Kampala|Africa/Khartoum|Africa/Kigali|Africa/Kinshasa|Africa/Lagos|Africa/Libreville|Africa/Lome|Africa/Luanda|Africa/Lubumbashi|Africa/Lusaka|Africa/Malabo|Africa/Maputo|Africa/Maseru|Africa/Mbabane|Africa/Mogadishu|Africa/Monrovia|Africa/Nairobi|Africa/Ndjamena|Africa/Niamey|Africa/Nouakchott|Africa/Ouagadougou|Africa/Porto-Novo|Africa/Sao_Tome|Africa/Tripoli|Africa/Tunis|Africa/Windhoek|America/Anchorage|America/Anguilla|America/Antigua|America/Argentina/Buenos_Aires|America/Argentina/Cordoba|America/Argentina/Tucuman|America/Argentina/Ushuaia|America/Aruba|America/Asuncion|America/Bahia|America/Barbados|America/Belem|America/Belize|America/Bogota|America/Cancun|America/Caracas|America/Cayenne|America/Cayman|America/Chicago|America/Ciudad_Juarez|America/Costa_Rica|America/Curacao|America/Denver|America/Detroit|America/Dominica|America/Edmonton|America/El_Salvador|America/Fortaleza|America/Grand_Turk|America/Grenada|America/Guadeloupe|America/Guatemala|America/Guayaquil|America/Guyana|America/Halifax|America/Havana|America/Hermosillo|America/Indiana/Indianapolis|America/Jamaica|America/Kentucky/Louisville|America/Kralendijk|America/La_Paz|America/Lima|America/Los_Angeles|America/Lower_Princes|America/Maceio|America/Managua|America/Manaus|America/Marigot|America/Martinique|America/Merida|America/Mexico_City|America/Miquelon|America/Montevideo|America/Montserrat|America/Nassau|America/New_York|America/Nuuk|America/Panama|America/Paramaribo|America/Phoenix|America/Port-au-Prince|America/Port_of_Spain|America/Puerto_Rico|America/Punta_Arenas|America/Recife|America/Santiago|America/Santo_Domingo|America/Sao_Paulo|America/St_Barthelemy|America/St_Johns|America/St_Kitts|America/St_Lucia|America/St_Thomas|America/St_Vincent|America/Tegucigalpa|America/Tijuana|America/Toronto|America/Tortola|America/Vancouver|America/Whitehorse|America/Winnipeg|Arctic/Longyearbyen|Asia/Aden|Asia/Almaty|Asia/Amman|Asia/Ashgabat|Asia/Baghdad|Asia/Bahrain|Asia/Baku|Asia/Bangkok|Asia/Beirut|Asia/Bishkek|Asia/Brunei|Asia/Colombo|Asia/Damascus|Asia/Dhaka|Asia/Dili|Asia/Dubai|Asia/Dushanbe|Asia/Hebron|Asia/Ho_Chi_Minh|Asia/Hong_Kong|Asia/Jakarta|Asia/Jayapura|Asia/Jerusalem|Asia/Kabul|Asia/Kamchatka|Asia/Karachi|Asia/Kathmandu|Asia/Kolkata|Asia/Kuala_Lumpur|Asia/Kuwait|Asia/Macau|Asia/Makassar|Asia/Manila|Asia/Muscat|Asia/Nicosia|Asia/Novosibirsk|Asia/Omsk|Asia/Phnom_Penh|Asia/Pyongyang|Asia/Qatar|Asia/Riyadh|Asia/Seoul|Asia/Shanghai|Asia/Singapore|Asia/Taipei|Asia/Tashkent|Asia/Tbilisi|Asia/Tehran|Asia/Thimphu|Asia/Tokyo|Asia/Ulaanbaatar|Asia/Urumqi|Asia/Vientiane|Asia/Vladivostok|Asia/Yakutsk|Asia/Yangon|Asia/Yekaterinburg|Asia/Yerevan|Atlantic/Azores|Atlantic/Bermuda|Atlantic/Canary|Atlantic/Cape_Verde|Atlantic/Faroe|Atlantic/Madeira|Atlantic/Reykjavik|Atlantic/South_Georgia|Atlantic/St_Helena|Atlantic/Stanley|Australia/Brisbane|Australia/Darwin|Australia/Hobart|Australia/Melbourne|Australia/Perth|Australia/Sydney|Europe/Amsterdam|Europe/Andorra|Europe/Athens|Europe/Belgrade|Europe/Berlin|Europe/Bratislava|Europe/Brussels|Europe/Bucharest|Europe/Budapest|Europe/Chisinau|Europe/Copenhagen|Europe/Dublin|Europe/Gibraltar|Europe/Guernsey|Europe/Helsinki|Europe/Isle_of_Man|Europe/Istanbul|Europe/Jersey|Europe/Kaliningrad|Europe/Kyiv|Europe/Lisbon|Europe/Ljubljana|Europe/London|Europe/Luxembourg|Europe/Madrid|Europe/Malta|Europe/Mariehamn|Europe/Minsk|Europe/Monaco|Europe/Moscow|Europe/Oslo|Europe/Paris|Europe/Podgorica|Europe/Prague|Europe/Riga|Europe/Rome|Europe/San_Marino|Europe/Sarajevo|Europe/Skopje|Europe/Sofia|Europe/Stockholm|Europe/Tallinn|Europe/Tirane|Europe/Vaduz|Europe/Vatican|Europe/Vienna|Europe/Vilnius|Europe/Warsaw|Europe/Zagreb|Europe/Zurich|Indian/Antananarivo|Indian/Christmas|Indian/Cocos|Indian/Comoro|Indian/Kerguelen|Indian/Mahe|Indian/Maldives|Indian/Mauritius|Indian/Mayotte|Indian/Reunion|Pacific/Apia|Pacific/Auckland|Pacific/Efate|Pacific/Fiji|Pacific/Funafuti|Pacific/Guadalcanal|Pacific/Guam|Pacific/Honolulu|Pacific/Majuro|Pacific/Nauru|Pacific/Niue|Pacific/Norfolk|Pacific/Noumea|Pacific/Pago_Pago|Pacific/Palau|Pacific/Pitcairn|Pacific/Pohnpei|Pacific/Port_Moresby|Pacific/Rarotonga|Pacific/Saipan|Pacific/Tahiti|Pacific/Tarawa|Pacific/Tongatapu|Pacific/Wallis`,
// tijdzone zonder stad met dezelfde naam: nummer van de stad, of breedte,lengte
ZONEPLEK={"Europe/Andorra":"595","America/Antigua":"557","America/Anguilla":"627","Europe/Tirane":"376","Antarctica/McMurdo":"-77.8,166.6","Antarctica/Casey":"-66.3,110.5","Antarctica/Davis":"-68.6,78.0","Antarctica/DumontDUrville":"-66.7,140.0","Antarctica/Mawson":"-67.6,62.9","Antarctica/Palmer":"-64.8,-64.1","Antarctica/Rothera":"-67.6,-68.1","Antarctica/Syowa":"-69.0,39.6","Antarctica/Troll":"-72.0,2.5","Antarctica/Vostok":"-78.4,106.9","America/Argentina/Salta":"-24.8,-65.4","America/Argentina/Jujuy":"-24.2,-65.3","America/Argentina/Tucuman":"337","America/Argentina/Catamarca":"-28.5,-65.8","America/Argentina/La_Rioja":"-29.4,-66.8","America/Argentina/San_Juan":"-31.5,-68.5","America/Argentina/Mendoza":"-32.9,-68.8","America/Argentina/San_Luis":"-33.3,-66.3","America/Argentina/Rio_Gallegos":"-51.6,-69.2","Australia/Lord_Howe":"-31.6,159.1","Antarctica/Macquarie":"-54.5,158.9","Australia/Broken_Hill":"-31.9,141.4","Australia/Lindeman":"-20.3,149.0","Australia/Adelaide":"-34.9,138.6","Australia/Eucla":"-31.7,128.9","America/Aruba":"578","America/Barbados":"503","Asia/Bahrain":"473","Africa/Bujumbura":"540","America/St_Barthelemy":"620","Atlantic/Bermuda":"633","Asia/Brunei":"541","America/Noronha":"-3.9,-32.4","America/Araguaina":"-7.2,-48.2","America/Bahia":"100","America/Campo_Grande":"-20.4,-54.6","America/Cuiaba":"-15.6,-56.1","America/Santarem":"-2.4,-54.9","America/Porto_Velho":"-8.8,-63.9","America/Boa_Vista":"2.8,-60.7","America/Eirunepe":"-6.7,-69.9","America/Rio_Branco":"-10.0,-67.8","America/Belize":"606","America/St_Johns":"496","America/Glace_Bay":"46.2,-60.0","America/Moncton":"46.1,-64.8","America/Goose_Bay":"53.3,-60.4","America/Blanc-Sablon":"51.4,-57.1","America/Iqaluit":"63.7,-68.5","America/Atikokan":"48.8,-91.6","America/Resolute":"74.7,-94.8","America/Rankin_Inlet":"62.8,-92.1","America/Regina":"50.4,-104.7","America/Swift_Current":"50.3,-107.8","America/Cambridge_Bay":"69.1,-105.0","America/Inuvik":"68.3,-133.7","America/Creston":"49.1,-116.5","America/Dawson_Creek":"55.8,-120.2","America/Fort_Nelson":"58.8,-122.7","America/Dawson":"64.1,-139.4","Indian/Cocos":"639","Africa/Abidjan":"418","Pacific/Rarotonga":"607","America/Coyhaique":"-45.6,-72.1","Pacific/Easter":"-27.1,-109.4","America/Costa_Rica":"398","Atlantic/Cape_Verde":"477","America/Curacao":"485","Indian/Christmas":"638","Asia/Famagusta":"35.1,34.0","Europe/Busingen":"47.7,8.7","America/Dominica":"603","Pacific/Galapagos":"-0.9,-89.6","Africa/El_Aaiun":"450","Africa/Ceuta":"35.9,-5.3","Atlantic/Canary":"385","Pacific/Fiji":"521","Pacific/Chuuk":"7.4,151.8","Pacific/Pohnpei":"616","Pacific/Kosrae":"5.3,163.0","Atlantic/Faroe":"608","America/Grenada":"615","Europe/Guernsey":"604","America/Danmarkshavn":"76.8,-18.7","America/Scoresbysund":"70.5,-22.0","America/Thule":"76.6,-68.8","America/Guadeloupe":"611","Africa/Malabo":"3.8,8.8","Atlantic/South_Georgia":"642","America/Guatemala":"251","Pacific/Guam":"566","America/Guyana":"433","Asia/Pontianak":"-0.0,109.3","Asia/Makassar":"-5.1,119.4","Europe/Isle_of_Man":"588","Indian/Chagos":"-7.3,72.4","Europe/Jersey":"582","America/Jamaica":"257","Pacific/Kanton":"-2.8,-171.7","Pacific/Kiritimati":"1.9,-157.3","Indian/Comoro":"527","America/St_Kitts":"609","Asia/Kuwait":"546","America/Cayman":"580","Asia/Qyzylorda":"44.8,65.5","Asia/Qostanay":"53.2,63.6","Asia/Aqtobe":"50.3,57.2","Asia/Aqtau":"44.5,50.3","Asia/Atyrau":"47.1,51.9","Asia/Oral":"51.2,51.4","America/St_Lucia":"599","Pacific/Kwajalein":"9.1,167.3","Asia/Yangon":"16.8,96.2","Asia/Hovd":"48.0,91.7","America/Martinique":"510","America/Montserrat":"643","Europe/Malta":"617","Indian/Mauritius":"465","Indian/Maldives":"499","Africa/Blantyre":"-15.8,35.0","America/Monterrey":"25.7,-100.3","America/Matamoros":"25.8,-97.5","America/Chihuahua":"28.6,-106.1","America/Ojinaga":"29.6,-104.4","America/Mazatlan":"23.2,-106.4","America/Bahia_Banderas":"20.8,-105.2","Asia/Kuching":"1.6,110.3","Pacific/Norfolk":"634","Pacific/Nauru":"631","Pacific/Niue":"637","Pacific/Chatham":"-44.0,-176.6","America/Panama":"381","Pacific/Tahiti":"587","Pacific/Marquesas":"-9.0,-139.5","Pacific/Gambier":"-23.1,-134.9","Pacific/Bougainville":"-6.2,155.6","America/Miquelon":"619","Pacific/Pitcairn":"640","America/Puerto_Rico":"377","Asia/Gaza":"31.5,34.5","Asia/Hebron":"373","Atlantic/Madeira":"498","Atlantic/Azores":"597","Pacific/Palau":"644","Asia/Qatar":"396","Indian/Reunion":"466","Europe/Simferopol":"45.0,34.1","Europe/Kirov":"58.6,49.6","Europe/Volgograd":"48.7,44.4","Europe/Astrakhan":"46.4,48.0","Europe/Saratov":"51.6,46.0","Europe/Ulyanovsk":"54.3,48.4","Europe/Samara":"53.2,50.1","Asia/Barnaul":"53.4,83.8","Asia/Tomsk":"56.5,85.0","Asia/Novokuznetsk":"53.8,87.1","Asia/Krasnoyarsk":"56.0,92.8","Asia/Irkutsk":"52.3,104.3","Asia/Chita":"52.0,113.5","Asia/Khandyga":"62.6,135.6","Asia/Ust-Nera":"64.5,143.2","Asia/Magadan":"59.6,150.8","Asia/Sakhalin":"47.0,142.7","Asia/Srednekolymsk":"67.5,153.7","Asia/Kamchatka":"454","Asia/Anadyr":"64.8,177.5","Pacific/Guadalcanal":"551","Indian/Mahe":"593","Atlantic/St_Helena":"636","America/El_Salvador":"344","America/Lower_Princes":"629","America/Grand_Turk":"624","Africa/Ndjamena":"202","Indian/Kerguelen":"641","Pacific/Fakaofo":"-9.4,-171.2","Pacific/Tongatapu":"594","Africa/Dar_es_Salaam":"291","Pacific/Midway":"28.2,-177.4","Pacific/Wake":"19.3,166.6","America/Kentucky/Monticello":"36.8,-84.8","America/Indiana/Vincennes":"38.7,-87.5","America/Indiana/Winamac":"41.0,-86.6","America/Indiana/Marengo":"38.4,-86.3","America/Indiana/Petersburg":"38.5,-87.3","America/Indiana/Vevay":"38.7,-85.1","America/Indiana/Tell_City":"38.0,-86.8","America/Indiana/Knox":"41.3,-86.6","America/Menominee":"45.1,-87.6","America/North_Dakota/Center":"47.1,-101.3","America/North_Dakota/New_Salem":"46.8,-101.4","America/North_Dakota/Beulah":"47.2,-101.8","America/Boise":"43.6,-116.2","America/Juneau":"58.3,-134.4","America/Sitka":"57.2,-135.3","America/Metlakatla":"55.1,-131.6","America/Yakutat":"59.5,-139.7","America/Nome":"64.5,-165.4","America/Adak":"51.9,-176.7","Asia/Samarkand":"39.7,66.8","Europe/Vatican":"635","America/St_Vincent":"592","America/Tortola":"614","America/St_Thomas":"600","Asia/Ho_Chi_Minh":"6","Pacific/Efate":"575","Pacific/Wallis":"630","Asia/Aden":"12.8,45.2","Indian/Mayotte":"553","Asia/Calcutta":"60","Asia/Katmandu":"198","Asia/Saigon":"6","Asia/Rangoon":"16.8,96.2","Europe/Kiev":"88","America/Buenos_Aires":"90","Atlantic/Faeroe":"608","America/Godthab":"605","Asia/Dacca":"16","Asia/Ulan_Bator":"271","America/Indianapolis":"265","America/Louisville":"319","America/Cordoba":"132","America/Mendoza":"-32.9,-68.8","America/Jujuy":"-24.2,-65.3","America/Catamarca":"-28.5,-65.8","Pacific/Truk":"7.4,151.8","Pacific/Ponape":"616","Pacific/Enderbury":"-2.8,-171.7","Africa/Asmera":"332","Asia/Thimbu":"502","Asia/Macao":"309","America/Coral_Harbour":"48.8,-91.6","Asia/Istanbul":"4","US/Eastern":"26","US/Central":"102","US/Mountain":"290","US/Pacific":"72"};
