const genCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const length = 5;
  let result = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters.charAt(randomIndex);
  }

  return result;
};

const formatDate = (dateString) => {
  const date = new Date(dateString);

  const options = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };

  const formattedDate = date.toLocaleDateString('en-US', options);
  return formattedDate;
}

function formatTime(minutes) {
  var hours = Math.floor(minutes / 60);
  var remainingMinutes = minutes % 60;
  if (hours > 0) {
    let times = `${hours} Hour `;

    if (remainingMinutes > 0) {
      times += `${remainingMinutes} Minute`;
    }

    return times;
  } else {
    if (remainingMinutes == 0) {
      return "-";
    } else {
      return remainingMinutes + " Minute";
    }
  }
}

const isValidUrl = urlString => {
  try {
    return Boolean(new URL(urlString));
  }
  catch (e) {
    return false;
  }
}

function numberText(nilai) {
  nilai = Math.abs(nilai);
  const huruf = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh", "sebelas"];
  let temp = "";

  if (nilai < 12) {
    temp = " " + huruf[nilai];
  } else if (nilai < 20) {
    temp = numberText(nilai - 10) + " belas";
  } else if (nilai < 100) {
    temp = numberText(Math.floor(nilai / 10)) + " puluh" + numberText(nilai % 10);
  } else if (nilai < 200) {
    temp = " seratus" + numberText(nilai - 100);
  } else if (nilai < 1000) {
    temp = numberText(Math.floor(nilai / 100)) + " ratus" + numberText(nilai % 100);
  } else if (nilai < 2000) {
    temp = " seribu" + numberText(nilai - 1000);
  } else if (nilai < 1000000) {
    temp = numberText(Math.floor(nilai / 1000)) + " ribu" + numberText(nilai % 1000);
  } else if (nilai < 1000000000) {
    temp = numberText(Math.floor(nilai / 1000000)) + " juta" + numberText(nilai % 1000000);
  } else if (nilai < 1000000000000) {
    temp = numberText(Math.floor(nilai / 1000000000)) + " milyar" + numberText(nilai % 1000000000);
  } else if (nilai < 1000000000000000) {
    temp = numberText(Math.floor(nilai / 1000000000000)) + " trilyun" + numberText(nilai % 1000000000000);
  }

  return temp;
}

const capitalizeFirstChar = str => str.charAt(0).toUpperCase() + str.substring(1);

export { genCode, formatDate, isValidUrl, numberText, capitalizeFirstChar, formatTime };