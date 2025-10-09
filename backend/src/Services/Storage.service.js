const imageKit = require("imagekit");

const storageInstance = new imageKit({
  publicKey: process.env.PUBLIC_KEY,
  privateKey: process.env.PRIVATE_KEY,
  urlEndpoint: process.env.URL_ENDPOINT,
});

const sendFiles = async (file, fileName) => {
  try {
    const res = await storageInstance.upload({
      file,
      fileName,
      folder: "Instagram",
    });
    return res;
  } catch (error) {
    console.log("error in storage service->",error);
    
  }
};

module.exports=sendFiles;                                                                           
