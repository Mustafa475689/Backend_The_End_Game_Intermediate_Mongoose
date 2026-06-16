var express = require('express');
var router = express.Router();

const userModel = require('./users');

/* GET home page. */
router.get('/', function (req, res) {
  res.render('index');
});

// How can I perform a case insensitive search in Mongoose?
router.get('/create', async function (req, res) {
  let userdata = await userModel.create({
    username: "Aliya",
    nickname: "noor",
    description: "I am Noori",
    categories: ['Coding', 'Games', 'reading']
  });
  res.send(userdata);
});

router.get('/find', async function (req, res) {
  var regex = new RegExp('^aliya$', 'i');
  let user = await userModel.find({ username: regex });
  res.send(user);
});
// end.....

////////////////////////////////////////////////////////////////////////////////
// How do I find document where an array field contains all of a set of values?
///////////////////////////////////////////////////////////////////////////////
router.get('/categ', async function (req, res) {
  let user = await userModel.find({
    categories: {
      $all:  // $all use hu rha ha (java) category ke sare bany dhoondhne ke liye
        ["Cricket"]
    }
  });
  res.send(user);
});

// end.....

////////////////////////////////////////////////////////////////////////////////
// How can I search for documents with a  specific date range in mongoose?
///////////////////////////////////////////////////////////////////////////////
router.get('/date', async function (req, res) {
  var date1 = new Date('2026-06-15');
  var date2 = new Date('2026-07-15');
  let user = await userModel.find({
    datecreated: {
      $gte: date1,
      $lte: date2
    }
  });
  res.send(user);
});
// end........

////////////////////////////////////////////////////////////////////////////////
// How can I filter documents based on the existence of a field  in mongoose?
///////////////////////////////////////////////////////////////////////////////
router.get('/exist', async function (req, res) {
  let user = await userModel.find();
  res.send(user);
});
// end........

////////////////////////////////////////////////////////////////////////////////
// How can I filter documents based on a spcific field's length  in mongoose?
///////////////////////////////////////////////////////////////////////////////
router.get('/exprs', async function (req, res) {
  let user = await userModel.find({
    $expr: {
      $and: [
        { $gte: [ { $strLenCP: "$nickname" }, 0 ] },
        { $lte: [ { $strLenCP: "$nickname" }, 4 ] }
      ]
    }
  });
  res.send(user);
});
// end........


module.exports = router;


////////////////////////////////////////////////////////////////////////////////
//.....................//// NOTES//..........................................//
///////////////////////////////////////////////////////////////////////////////
// Regex
{/*
Regex main 2 terms huti ha 
1) (^) iska matlab huta ha shuru esa hu.
2) ($) iska matlab huta ha end esa hu.

tu ye hugaya ke ^hello$ (shuru hu hello jesa or end hu hellon jesa);

*/}
