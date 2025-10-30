        // state and lga

// ---------------------- STATE AND LGA DATA ----------------------
const nigeriaData = {
  "Abia": ["Aba North","Aba South","Arochukwu","Bende","Ikwuano","Isiala Ngwa North","Isiala Ngwa South","Isuikwuato","Obi Ngwa","Ohafia","Osisioma","Ugwunagbo","Ukwa East","Ukwa West","Umuahia North","Umuahia South","Umu Nneochi"],
  "Adamawa": ["Demsa","Fufure","Ganye","Gayuk","Gombi","Grie","Hong","Jada","Lamurde","Madagali","Maiha","Mayo Belwa","Michika","Mubi North","Mubi South","Numan","Shelleng","Song","Toungo","Yola North","Yola South"],
  "Akwa Ibom": ["Abak","Eastern Obolo","Eket","Esit Eket","Essien Udim","Etim Ekpo","Etinan","Ibeno","Ibesikpo Asutan","Ibiono Ibom","Ika","Ikono","Ikot Abasi","Ikot Ekpene","Ini","Itu","Mbo","Mkpat Enin","Nsit Atai","Nsit Ibom","Nsit Ubium","Obot Akara","Okobo","Onna","Oron","Oruk Anam","Udung Uko","Ukanafun","Uruan","Urue-Offong/Oruko","Uyo"],
  "Anambra": ["Aguata","Anambra East","Anambra West","Anaocha","Awka North","Awka South","Ayamelum","Dunukofia","Ekwusigo","Idemili North","Idemili South","Ihiala","Njikoka","Nnewi North","Nnewi South","Ogbaru","Onitsha North","Onitsha South","Orumba North","Orumba South","Oyi"],
  "Bauchi": ["Alkaleri","Bauchi","Bogoro","Damban","Darazo","Dass","Gamawa","Ganjuwa","Giade","Itas/Gadau","Jama'are","Katagum","Kirfi","Misau","Ningi","Shira","Tafawa Balewa","Toro","Warji","Zaki"],
  "Bayelsa": ["Brass","Ekeremor","Kolokuma/Opokuma","Nembe","Ogbia","Sagbama","Southern Ijaw","Yenagoa"],
  "Benue": ["Ado","Agatu","Apa","Buruku","Gboko","Guma","Gwer East","Gwer West","Katsina-Ala","Konshisha","Kwande","Logo","Makurdi","Obi","Ogbadibo","Ohimini","Oju","Okpokwu","Oturkpo","Tarka","Ukum","Ushongo","Vandeikya"],
  "Borno": ["Abadam","Askira/Uba","Bama","Bayo","Biu","Chibok","Damboa","Dikwa","Gubio","Guzamala","Gwoza","Hawul","Jere","Kaga","Kala/Balge","Konduga","Kukawa","Kwaya Kusar","Mafa","Magumeri","Maiduguri","Marte","Mobbar","Monguno","Ngala","Nganzai","Shani"],
  "Cross River": ["Abi","Akamkpa","Akpabuyo","Bakassi","Bekwarra","Biase","Boki","Calabar Municipal","Calabar South","Etung","Ikom","Obanliku","Obubra","Obudu","Odukpani","Ogoja","Yakuur","Yala"],
  "Delta": ["Aniocha North","Aniocha South","Bomadi","Burutu","Ethiope East","Ethiope West","Ika North East","Ika South","Isoko North","Isoko South","Ndokwa East","Ndokwa West","Okpe","Oshimili North","Oshimili South","Patani","Sapele","Udu","Ughelli North","Ughelli South","Ukwuani","Uvwie","Warri North","Warri South","Warri South West"],
  "Ebonyi": ["Abakaliki","Afikpo North","Afikpo South","Ebonyi","Ezza North","Ezza South","Ikwo","Ishielu","Ivo","Izzi","Ohaozara","Ohaukwu","Onicha"],
  "Edo": ["Akoko-Edo","Egor","Esan Central","Esan North-East","Esan South-East","Esan West","Etsako Central","Etsako East","Etsako West","Igueben","Ikpoba-Okha","Orhionmwon","Oredo","Ovia North-East","Ovia South-West","Owan East","Owan West","Uhunmwonde"],
  "Ekiti": ["Ado-Ekiti","Efon","Ekiti East","Ekiti South-West","Ekiti West","Emure","Gbonyin","Ido Osi","Ijero","Ikere","Ikole","Ilejemeje","Irepodun/Ifelodun","Ise/Orun","Moba","Oye"],
  "Enugu": ["Aninri","Awgu","Enugu East","Enugu North","Enugu South","Ezeagu","Igbo Etiti","Igbo Eze North","Igbo Eze South","Isi Uzo","Nkanu East","Nkanu West","Nsukka","Oji River","Udenu","Udi","Uzo Uwani"],
  "Gombe": ["Akko","Balanga","Billiri","Dukku","Funakaye","Gombe","Kaltungo","Kwami","Nafada","Shongom","Yamaltu/Deba"],
  "Imo": ["Aboh Mbaise","Ahiazu Mbaise","Ehime Mbano","Ezinihitte","Ideato North","Ideato South","Ihitte/Uboma","Ikeduru","Isiala Mbano","Isu","Mbaitoli","Ngor Okpala","Njaba","Nkwerre","Nwangele","Obowo","Oguta","Ohaji/Egbema","Okigwe","Orlu","Orsu","Oru East","Oru West","Owerri Municipal","Owerri North","Owerri West","Unuimo"],
  "Kaduna": ["Birnin Gwari","Chikun","Giwa","Igabi","Ikara","Jaba","Jema’a","Kachia","Kaduna North","Kaduna South","Kagarko","Kajuru","Kaura","Kauru","Kubau","Kudan","Lere","Makarfi","Sabon Gari","Sanga","Soba","Zangon Kataf","Zaria"],
  "Kano": ["Ajingi","Albasu","Bagwai","Bebeji","Bichi","Bunkure","Dala","Dambatta","Dawakin Kudu","Dawakin Tofa","Doguwa","Fagge","Gabasawa","Garko","Garun Mallam","Gaya","Gezawa","Gwale","Gwarzo","Kabo","Kano Municipal","Karaye","Kibiya","Kiru","Kumbotso","Kunchi","Kura","Madobi","Makoda","Minjibir","Nasarawa","Rano","Rimin Gado","Rogo","Shanono","Sumaila","Takai","Tarauni","Tofa","Tsanyawa","Tudun Wada","Ungogo","Warawa","Wudil"],
  "Katsina": ["Bakori","Batagarawa","Batsari","Baure","Bindawa","Charanchi","Dandume","Danja","Dan Musa","Daura","Dutsi","Dutsin Ma","Faskari","Funtua","Ingawa","Jibia","Kafur","Kaita","Kankara","Kankia","Katsina","Kurfi","Kusada","Mai’Adua","Malumfashi","Mani","Mashi","Matazu","Musawa","Rimi","Sabuwa","Safana","Sandamu","Zango"],
  "Kogi": ["Adavi","Ajaokuta","Ankpa","Bassa","Dekina","Ibaji","Idah","Igalamela-Odolu","Ijumu","Kabba/Bunu","Kogi","Lokoja","Mopa-Muro","Ofu","Ogori/Magongo","Okehi","Okene","Olamaboro","Omala","Yagba East","Yagba West"],
  "Kwara": ["Asa","Baruten","Edu","Ekiti","Ifelodun","Ilorin East","Ilorin South","Ilorin West","Irepodun","Isin","Kaiama","Moro","Offa","Oke Ero","Oyun","Pategi"],
  "Lagos": ["Agege","Ajeromi-Ifelodun","Alimosho","Amuwo-Odofin","Apapa","Badagry","Epe","Eti-Osa","Ibeju-Lekki","Ifako-Ijaiye","Ikeja","Ikorodu","Kosofe","Lagos Island","Lagos Mainland","Mushin","Ojo","Oshodi-Isolo","Shomolu","Surulere"],
  "Nasarawa": ["Akwanga","Awe","Doma","Karu","Keana","Keffi","Kokona","Lafia","Nasarawa","Nasarawa Egon","Obi","Toto","Wamba"],
  "Niger": ["Agaie","Agwara","Bida","Borgu","Bosso","Chanchaga","Edati","Gbako","Gurara","Katcha","Kontagora","Lapai","Lavun","Magama","Mariga","Mashegu","Mokwa","Muya","Paikoro","Rafi","Rijau","Shiroro","Suleja","Tafa","Wushishi"],
  "Ogun": ["Abeokuta North","Abeokuta South","Ado-Odo/Ota","Egbado North","Egbado South","Ewekoro","Ifo","Ijebu East","Ijebu North","Ijebu North East","Ijebu Ode","Ikenne","Imeko Afon","Ipokia","Obafemi Owode","Odeda","Odogbolu","Ogun Waterside","Remo North","Shagamu"],
  "Ondo": ["Akoko North-East","Akoko North-West","Akoko South-East","Akoko South-West","Akure North","Akure South","Ese Odo","Idanre","Ifedore","Ilaje","Ile Oluji/Okeigbo","Irele","Odigbo","Okitipupa","Ondo East","Ondo West","Ose","Owo"],
  "Osun": ["Aiyedaade","Aiyedire","Atakunmosa East","Atakunmosa West","Boluwaduro","Boripe","Ede North","Ede South","Egbedore","Ejigbo","Ife Central","Ife East","Ife North","Ife South","Ifedayo","Ifelodun","Ila","Ilesa East","Ilesa West","Irepodun","Irewole","Isokan","Iwo","Obokun","Odo Otin","Ola Oluwa","Olorunda","Oriade","Orolu","Osogbo"],
  "Oyo": ["Afijio","Akinyele","Atiba","Atisbo","Egbeda","Ibadan North","Ibadan North-East","Ibadan North-West","Ibadan South-East","Ibadan South-West","Ibarapa Central","Ibarapa East","Ibarapa North","Ido","Irepo","Iseyin","Itesiwaju","Iwajowa","Kajola","Lagelu","Ogbomosho North","Ogbomosho South","Ogo Oluwa","Olorunsogo","Oluyole","Ona Ara","Orelope","Ori Ire","Oyo East","Oyo West","Saki East","Saki West","Surulere"],
  "Plateau": ["Barkin Ladi","Bassa","Bokkos","Jos East","Jos North","Jos South","Kanam","Kanke","Langtang North","Langtang South","Mangu","Mikang","Pankshin","Qua’an Pan","Riyom","Shendam","Wase"],
  "Rivers": ["Abua/Odual","Ahoada East","Ahoada West","Akuku-Toru","Andoni","Asari-Toru","Bonny","Degema","Eleme","Emohua","Etche","Gokana","Ikwerre","Khana","Obio/Akpor","Ogba/Egbema/Ndoni","Ogu/Bolo","Okrika","Omuma","Opobo/Nkoro","Oyigbo","Port Harcourt","Tai"],
  "Sokoto": ["Binji","Bodinga","Dange Shuni","Gada","Goronyo","Gudu","Gwadabawa","Illela","Isa","Kebbe","Kware","Rabah","Sabon Birni","Shagari","Silame","Sokoto North","Sokoto South","Tambuwal","Tangaza","Tureta","Wamako","Wurno","Yabo"],
  "Taraba": ["Ardo Kola","Bali","Donga","Gashaka","Gassol","Ibi","Jalingo","Karim Lamido","Kumi","Lau","Sardauna","Takum","Ussa","Wukari","Yorro","Zing"],
  "Yobe": ["Bade","Bursari","Damaturu","Fika","Fune","Geidam","Gujba","Gulani","Jakusko","Karasuwa","Machina","Nangere","Nguru","Potiskum","Tarmuwa","Yunusari","Yusufari"],
  "Zamfara": ["Anka","Bakura","Birnin Magaji/Kiyaw","Bukkuyum","Bungudu","Gummi","Gusau","Kaura Namoda","Maradun","Maru","Shinkafi","Talata Mafara","Chafe","Zurmi"],
  "FCT": ["Abaji","Bwari","Gwagwalada","Kuje","Kwali","Municipal Area Council"]
};

// ---------------------- INITIAL STATE POPULATION ----------------------
const stateSelect = document.getElementById("state");
const sortedStates = Object.keys(nigeriaData).sort();
function populateStates(list) {
  stateSelect.innerHTML = '<option value="">Select State of Origin</option>';
  list.forEach(state => {
    const opt = document.createElement("option");
    opt.value = state;
    opt.textContent = state;
    stateSelect.appendChild(opt);
  });
}
populateStates(sortedStates);

// ---------------------- STATE SEARCH ----------------------
function filterStates() {
  const query = document.getElementById("stateSearch").value.toLowerCase();
  const filtered = sortedStates.filter(s => s.toLowerCase().includes(query));
  populateStates(filtered);
}

// ---------------------- POPULATE LGAs ----------------------
function populateLGA() {
  const selectedState = stateSelect.value;
  const lgaSelect = document.getElementById("local");
  const lgaSearch = document.getElementById("lgaSearch");
  lgaSelect.innerHTML = '<option value="">Select Local Government</option>';
  if (nigeriaData[selectedState]) {
    nigeriaData[selectedState].sort().forEach(lga => {
      const opt = document.createElement("option");
      opt.value = lga;
      opt.textContent = lga;
      lgaSelect.appendChild(opt);
    });
  }
  lgaSearch.value = ''; // clear search box
}

// ---------------------- LGA SEARCH ----------------------
function filterLGA() {
  const query = document.getElementById("lgaSearch").value.toLowerCase();
  const selectedState = stateSelect.value;
  const lgaSelect = document.getElementById("local");
  if (!nigeriaData[selectedState]) return;
  const filtered = nigeriaData[selectedState].filter(lga => lga.toLowerCase().includes(query));
  lgaSelect.innerHTML = '<option value="">Select Local Government</option>';
  filtered.sort().forEach(lga => {
    const opt = document.createElement("option");
    opt.value = lga;
    opt.textContent = lga;
    lgaSelect.appendChild(opt);
  });
}


// ---------------------- DEPARTMENTS AND CLASSES ----------------------
const departmentData = {
  "Accounting": ["100 level","200 level","300 level","400 level"],
  "Adult Education": ["100 level","200 level","300 level","400 level"],
  "Agricultural Economics": ["100 level","200 level","300 level","400 level"],
  "Agricultural Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Animal Science": ["100 level","200 level","300 level","400 level"],
  "Architecture": ["100 level","200 level","300 level","400 level","500 level"],
  "Banking and Finance": ["100 level","200 level","300 level","400 level"],
  "Biochemistry": ["100 level","200 level","300 level","400 level"],
  "Biology": ["100 level","200 level","300 level","400 level"],
  "Botany": ["100 level","200 level","300 level","400 level"],
  "Business Administration": ["100 level","200 level","300 level","400 level"],
  "Business Education": ["100 level","200 level","300 level","400 level"],
  "Chemical Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Chemistry": ["100 level","200 level","300 level","400 level"],
  "Civil Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Computer Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Computer Science": ["100 level","200 level","300 level","400 level","500 level"],
  "Crop Science": ["100 level","200 level","300 level","400 level"],
  "Cyber Security": ["100 level","200 level","300 level","400 level","500 level"],
  "Dentistry": ["100 level","200 level","300 level","400 level","500 level","600 level"],
  "Economics": ["100 level","200 level","300 level","400 level"],
  "Educational Management": ["100 level","200 level","300 level","400 level"],
  "Electrical and Electronics Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "English and Literary Studies": ["100 level","200 level","300 level","400 level"],
  "Entrepreneurship": ["100 level","200 level","300 level","400 level"],
  "Environmental Management": ["100 level","200 level","300 level","400 level"],
  "Estate Management": ["100 level","200 level","300 level","400 level","500 level"],
  "Fine and Applied Arts": ["100 level","200 level","300 level","400 level"],
  "Fisheries": ["100 level","200 level","300 level","400 level"],
  "Food Science and Technology": ["100 level","200 level","300 level","400 level"],
  "Forestry": ["100 level","200 level","300 level","400 level"],
  "Geography": ["100 level","200 level","300 level","400 level"],
  "Geology": ["100 level","200 level","300 level","400 level"],
  "Guidance and Counselling": ["100 level","200 level","300 level","400 level"],
  "History and International Studies": ["100 level","200 level","300 level","400 level"],
  "Industrial Relations and Personnel Management": ["100 level","200 level","300 level","400 level"],
  "Information Technology": ["100 level","200 level","300 level","400 level","500 level"],
  "Insurance": ["100 level","200 level","300 level","400 level"],
  "Law": ["100 level","200 level","300 level","400 level","500 level"],
  "Linguistics": ["100 level","200 level","300 level","400 level"],
  "Mass Communication": ["100 level","200 level","300 level","400 level"],
  "Mathematics": ["100 level","200 level","300 level","400 level"],
  "Mechanical Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Medical Laboratory Science": ["100 level","200 level","300 level","400 level","500 level"],
  "Medicine and Surgery": ["100 level","200 level","300 level","400 level","500 level","600 level"],
  "Metallurgical and Materials Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Meteorology": ["100 level","200 level","300 level","400 level"],
  "Microbiology": ["100 level","200 level","300 level","400 level"],
  "Music": ["100 level","200 level","300 level","400 level"],
  "Nursing Science": ["100 level","200 level","300 level","400 level","500 level","600 level"],
  "Optometry": ["100 level","200 level","300 level","400 level","500 level"],
  "Petroleum Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Pharmacy": ["100 level","200 level","300 level","400 level","500 level"],
  "Philosophy": ["100 level","200 level","300 level","400 level"],
  "Physics": ["100 level","200 level","300 level","400 level"],
  "Physiotherapy": ["100 level","200 level","300 level","400 level","500 level"],
  "Political Science": ["100 level","200 level","300 level","400 level"],
  "Psychology": ["100 level","200 level","300 level","400 level"],
  "Public Health": ["100 level","200 level","300 level","400 level"],
  "Quantity Surveying": ["100 level","200 level","300 level","400 level","500 level"],
  "Radiography": ["100 level","200 level","300 level","400 level","500 level"],
  "Religious Studies": ["100 level","200 level","300 level","400 level"],
  "Science Education": ["100 level","200 level","300 level","400 level"],
  "Social Work": ["100 level","200 level","300 level","400 level"],
  "Software Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Sociology": ["100 level","200 level","300 level","400 level"],
  "Soil Science": ["100 level","200 level","300 level","400 level"],
  "Statistics": ["100 level","200 level","300 level","400 level"],
  "Surveying and Geoinformatics": ["100 level","200 level","300 level","400 level","500 level"],
  "Systems Engineering": ["100 level","200 level","300 level","400 level","500 level"],
  "Theatre and Film Studies": ["100 level","200 level","300 level","400 level"],
  "Theatre Arts": ["100 level","200 level","300 level","400 level"],
  "Transport Management": ["100 level","200 level","300 level","400 level"],
  "Urban and Regional Planning": ["100 level","200 level","300 level","400 level","500 level"],
  "Veterinary Medicine": ["100 level","200 level","300 level","400 level","500 level","600 level"],
  "Zoology": ["100 level","200 level","300 level","400 level"]
};

// ---------------------- POPULATE DROPDOWN ----------------------
const departmentSelect = document.getElementById("department");
const sortedDepartments = Object.keys(departmentData).sort();

function populateDepartments(list) {
  departmentSelect.innerHTML = '<option value="">Select Department</option>';
  list.forEach(dept => {
    const opt = document.createElement("option");
    opt.value = dept;
    opt.textContent = dept;
    departmentSelect.appendChild(opt);
  });
}

populateDepartments(sortedDepartments);

// ---------------------- SEARCH FUNCTION ----------------------
function filterDepartments() {
  const query = document.getElementById("deptSearch").value.toLowerCase();
  const filtered = sortedDepartments.filter(d => d.toLowerCase().includes(query));
  populateDepartments(filtered);
}

// ---------------------- CLASS LEVEL AUTO-FILL ----------------------
function LevelSelection() {
  const classSelect = document.getElementById("clas");
  const selectedDept = departmentSelect.value;
  classSelect.innerHTML = '<option value="">Select Class Level</option>';
  if (departmentData[selectedDept]) {
    departmentData[selectedDept].forEach(level => {
      const opt = document.createElement("option");
      opt.value = level;
      opt.textContent = level;
      classSelect.appendChild(opt);
    });
  }
}


    // form validation
    function validateform() {
      const f = document.forms["boy"];
      const name= f["name"].value.trim();
      const gender= f["gender"].value;
      const address= f["address"].value.trim();
      const state= f["state"].value;
      const local= f["local"].value;
      const dob= f["dob"].value;
      const clas=f["clas"].value;
      const department=f["department"].value;
      const university=f["university"].value;
      const blood= f["blood"].value.trim();
      
      // Check if any field is empty
      if (!name || !gender || !address || !state || !local || !dob || !blood || !clas || !department || !university) {
        alert(" Please fill all fields before submitting.");
        return false;
      }

      // Calculate age
      let age = new Date().getFullYear() - new Date(dob).getFullYear();

      // Display success message
      
      alert(`Dear ${name}, you are ${age} years old.\nYou are attending ${university} university.You are from ${local} local government in ${state} State.\nYour address is ${address}.\nYour blood group is ${blood}.\nYou are in ${clas} and in ${department} department.`);
      return
    }
//  Full Alphabetically Arranged List of Nigerian Universities
const universities = [
  "Abia State University, Uturu",
  "Abubakar Tafawa Balewa University, Bauchi",
  "Achievers University, Owo",
  "Adamawa State University, Mubi",
  "Adekunle Ajasin University, Akungba-Akoko",
  "Adeleke University, Ede",
  "Afe Babalola University, Ado-Ekiti",
  "Ahmadu Bello University, Zaria",
  "Ajayi Crowther University, Oyo",
  "Akwa Ibom State University, Mkpat-Enin",
  "Al-Hikmah University, Ilorin",
  "Al-Qalam University, Katsina",
  "Ambrose Alli University, Ekpoma",
  "American University of Nigeria, Yola",
  "Anchor University, Lagos",
  "Arthur Jarvis University, Akpabuyo",
  "Atiba University, Oyo",
  "Augustine University, Ilara-Epe",
  "Babcock University, Ilishan-Remo",
  "Bamidele Olumilua University of Education, Science and Technology, Ikere-Ekiti",
  "Bauchi State University, Gadau",
  "Bayero University, Kano",
  "Baze University, Abuja",
  "Bells University of Technology, Ota",
  "Benson Idahosa University, Benin City",
  "Benue State University, Makurdi",
  "Bingham University, Karu",
  "Borno State University, Maiduguri",
  "Bowen University, Iwo",
  "Caleb University, Imota",
  "Caritas University, Enugu",
  "Chrisland University, Abeokuta",
  "Clifford University, Owerrinta",
  "Coal City University, Enugu",
  "Covenant University, Ota",
  "Crawford University, Igbesa",
  "Crescent University, Abeokuta",
  "Cross River University of Technology, Calabar",
  "Crown Hill University, Ilorin",
  "Delta State University, Abraka",
  "Dominican University, Ibadan",
  "Ebonyi State University, Abakaliki",
  "Edo State University, Uzairue",
  "Edwin Clark University, Kiagbodo",
  "Ekiti State University, Ado Ekiti",
  "Elizade University, Ilara-Mokin",
  "Enugu State University of Science and Technology, Enugu",
  "Evangel University, Akaeze",
  "Federal University Dutse, Jigawa State",
  "Federal University Dutsin-Ma, Katsina",
  "Federal University Gashua, Yobe",
  "Federal University Gusau, Zamfara State",
  "Federal University Kashere, Gombe State",
  "Federal University Lafia, Nasarawa State",
  "Federal University Lokoja, Kogi State",
  "Federal University Ndufu-Alike, Ebonyi State",
  "Federal University Otuoke, Bayelsa State",
  "Federal University Oye-Ekiti, Ekiti State",
  "Federal University of Agriculture, Abeokuta",
  "Federal University of Petroleum Resources, Effurun",
  "Federal University of Technology, Akure",
  "Federal University of Technology, Minna",
  "Federal University of Technology, Owerri",
  "Federal University, Birnin Kebbi",
  "Federal University, Dutse",
  "Federal University, Wukari, Taraba State",
  "Fountain University, Osogbo",
  "Gombe State University, Gombe",
  "Gregory University, Uturu",
  "Hallmark University, Ijebu-Itele",
  "Ibrahim Badamasi Babangida University, Lapai",
  "Igbinedion University, Okada",
  "Ignatius Ajuru University of Education, Port Harcourt",
  "Imo State University, Owerri",
  "Joseph Ayo Babalola University, Ikeji-Arakeji",
  "Kaduna State University, Kaduna",
  "Kano University of Science and Technology, Wudil",
  "Kebbi State University of Science and Technology, Aliero",
  "Kings University, Ode Omu",
  "Kogi State University, Anyigba",
  "Kola Daisi University, Ibadan",
  "Kwara State University, Malete",
  "Ladoke Akintola University of Technology, Ogbomoso",
  "Lagos State University, Ojo",
  "Landmark University, Omu-Aran",
  "Lead City University, Ibadan",
  "Legacy University, Okija",
  "McPherson University, Seriki Sotayo",
  "Michael and Cecilia Ibru University, Agbara-Otor",
  "Michael Okpara University of Agriculture, Umudike",
  "Modibbo Adama University, Yola",
  "Mountain Top University, Ogun State",
  "Nasarawa State University, Keffi",
  "National Open University of Nigeria, Lagos",
  "Niger Delta University, Wilberforce Island",
  "Nigerian Army University, Biu",
  "Nnamdi Azikiwe University, Awka",
  "Novena University, Ogume",
  "Obafemi Awolowo University, Ile-Ife",
  "Oduduwa University, Ipetumodu",
  "Olabisi Onabanjo University, Ago-Iwoye",
  "Ondo State University of Science and Technology, Okitipupa",
  "Osun State University, Osogbo",
  "Pan-Atlantic University, Lagos",
  "Paul University, Awka",
  "Plateau State University, Bokkos",
  "Redeemer’s University, Ede",
  "Renaissance University, Enugu",
  "Rhema University, Aba",
  "Ritman University, Ikot Ekpene",
  "Rivers State University, Port Harcourt",
  "Salem University, Lokoja",
  "Samuel Adegboyega University, Ogwa",
  "Sokoto State University, Sokoto",
  "Southwestern University, Okun-Owa",
  "Spiritan University, Nneochi",
  "Summit University, Offa",
  "Tai Solarin University of Education, Ijebu-Ode",
  "Taraba State University, Jalingo",
  "Thomas Adewumi University, Oko-Irese",
  "Tunde Idiagbon University, Kwara",
  "Umaru Musa Yar’Adua University, Katsina",
  "University of Abuja, Abuja",
  "University of Agriculture, Makurdi",
  "University of Benin, Benin City",
  "University of Calabar, Calabar",
  "University of Ibadan, Ibadan",
  "University of Ilorin, Ilorin",
  "University of Jos, Jos",
  "University of Lagos, Lagos",
  "University of Maiduguri, Maiduguri",
  "University of Medical Sciences, Ondo",
  "University of Nigeria, Nsukka",
  "University of Port Harcourt, Port Harcourt",
  "University of Uyo, Uyo",
  "Usmanu Danfodiyo University, Sokoto",
  "Veritas University, Abuja",
  "Wellspring University, Benin City",
  "Wesley University, Ondo",
  "Western Delta University, Oghara",
  "Yobe State University, Damaturu",
  "Zamfara State University, Talata Mafara"
];

//  Sort alphabetically
const sortedUniversities = universities.sort((a, b) => a.localeCompare(b));

//  Populate dropdown
const universitySelect = document.getElementById("university");
function populateUniversities(list) {
  universitySelect.innerHTML = '<option value="">Select University</option>';
  list.forEach(uni => {
    const opt = document.createElement("option");
    opt.value = uni;
    opt.textContent = uni;
    universitySelect.appendChild(opt);
  });
}
populateUniversities(sortedUniversities);

// Search filter
function filterUniversities() {
  const query = document.getElementById("uniSearch").value.toLowerCase();
  const filtered = sortedUniversities.filter(u => u.toLowerCase().includes(query));
  populateUniversities(filtered);
}
