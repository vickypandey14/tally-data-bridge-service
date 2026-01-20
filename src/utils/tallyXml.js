const getCompaniesXml = () => {
  return `<ENVELOPE>
  <HEADER>
    <TALLYREQUEST>Export Data</TALLYREQUEST>
  </HEADER>
  <BODY>
    <EXPORTDATA>
      <REQUESTDESC>
        <REPORTNAME>ODBC Report</REPORTNAME>
        <STATICVARIABLES>
          <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
        </STATICVARIABLES>
      </REQUESTDESC>
      <REQUESTDATA>
        <SQLREQUEST TYPE="Method" SQL="Select Company.$Name as CompanyName from Company"/>
      </REQUESTDATA>
    </EXPORTDATA>
  </BODY>
</ENVELOPE>`;
};

const getLedgersXml = () => {
  return `<ENVELOPE>
  <HEADER>
    <TALLYREQUEST>Export Data</TALLYREQUEST>
  </HEADER>
  <BODY>
    <EXPORTDATA>
      <REQUESTDESC>
        <REPORTNAME>ODBC Report</REPORTNAME>
        <STATICVARIABLES>
          <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
        </STATICVARIABLES>
      </REQUESTDESC>
      <REQUESTDATA>
        <SQLREQUEST TYPE="Method" SQL="Select Ledger.$Name as LedgerName, Ledger.$Parent as ParentGroup from Ledger"/>
      </REQUESTDATA>
    </EXPORTDATA>
  </BODY>
</ENVELOPE>`;
};

const getHealthCheckXml = () => {
  return `<ENVELOPE><HEADER><TALLYREQUEST>Export Data</TALLYREQUEST></HEADER><BODY><EXPORTDATA><REQUESTDESC><REPORTNAME>ODBC Report</REPORTNAME><STATICVARIABLES><SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT></STATICVARIABLES></REQUESTDESC><REQUESTDATA><SQLREQUEST TYPE="Method" SQL="Select Company.$Name from Company"/></REQUESTDATA></EXPORTDATA></BODY></ENVELOPE>`;
};

module.exports = {
  getCompaniesXml,
  getLedgersXml,
  getHealthCheckXml,
};
