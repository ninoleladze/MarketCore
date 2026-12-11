using FluentAssertions;
using MarketCore.Infrastructure.Extensions;
using Xunit;

namespace MarketCore.Tests.Infrastructure;

/// <summary>
/// DATABASE_URL parsing for managed MySQL providers (Aiven, Railway, TiDB Cloud).
/// </summary>
public sealed class MySqlUrlParsingTests
{
    [Fact]
    public void ParseMySqlUrl_PlainUrl_BuildsConnectionString()
    {
        var cs = InfrastructureServiceCollectionExtensions.ParseMySqlUrl(
            "mysql://root:secret@db.example.com:3307/marketcore");

        cs.Should().Be("Server=db.example.com;Port=3307;Database=marketcore;User=root;Password=secret;");
    }

    [Fact]
    public void ParseMySqlUrl_EncodedPassword_IsDecoded()
    {
        var cs = InfrastructureServiceCollectionExtensions.ParseMySqlUrl(
            "mysql://avnadmin:p%40ss%3Aw0rd@host:3306/defaultdb");

        cs.Should().Contain("User=avnadmin;").And.Contain("Password=p@ss:w0rd;");
    }

    [Theory]
    [InlineData("ssl-mode=REQUIRED", "SslMode=REQUIRED;")]
    [InlineData("sslmode=VERIFY_IDENTITY", "SslMode=VERIFYIDENTITY;")]
    public void ParseMySqlUrl_SslModeQuery_IsHonoured(string query, string expected)
    {
        var cs = InfrastructureServiceCollectionExtensions.ParseMySqlUrl(
            $"mysql://u:p@host:12345/defaultdb?{query}");

        cs.Should().EndWith(expected);
    }

    [Fact]
    public void ParseMySqlUrl_NoPort_DefaultsTo3306()
    {
        var cs = InfrastructureServiceCollectionExtensions.ParseMySqlUrl("mysql://u:p@host/db");

        cs.Should().Contain("Port=3306;");
    }
}
