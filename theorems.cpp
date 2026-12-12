#include <cmath>
#include <cstdlib>
#include <iomanip>
#include <iostream>
#include <sstream>
#include <regex>
#include <stdexcept>
#include <string>
#include <vector>

namespace theorems {
using Values = std::vector<double>;
bool angle(double x) {return x > 0 && x < 180;}

Values calculate(const std::string& mode, const Values& v) {
    const auto need=[](bool valid) {if (!valid) throw std::invalid_argument("INVALID_INPUT");};
    for (double x:v) need(std::isfinite(x));
    if (mode=="semicircle" || mode=="tangentRadius") {
        need(v.empty()); return {90};
    }
    if (mode=="centre" || mode=="inscribed" || mode=="cyclic" || mode=="tangentChord" || mode=="sameSegment") {
        need(v.size()==1);
        const double x=v[0];
        if (mode=="inscribed") {need(x>0 && x<360); return {x/2};}
        need(angle(x));
        return {mode=="centre" ? 2*x : mode=="cyclic" ? 180-x : x};
    }
    if (mode=="triangle") {
        need(v.size()==2 && angle(v[0]) && angle(v[1]));
        if (v[0]+v[1]>=180) throw std::range_error("NO_TRIANGLE");
        return {180-v[0]-v[1]};
    }
    if (mode=="check") {
        need(v.size()==4);
        for (double x:v) need(angle(x));
        const double a=v[0],b=v[1],c=v[2],d=v[3];
        const bool cyclic=std::abs(a+c-180)<1e-9 && std::abs(b+d-180)<1e-9;
        return {a+b+c+d,a+c,b+d,cyclic ? 1.0 : 0.0,180-a,180-b};
    }
    throw std::invalid_argument("UNKNOWN_MODE");
}
}

void run_line(const std::string& line) {
    std::istringstream stream(line);
    std::string mode, token;
    if (!(stream >> mode)) return;
    theorems::Values values;
    static const std::regex number(R"([+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?)");
    try {
        while (stream >> token) {
            if (!std::regex_match(token, number)) throw std::invalid_argument("INVALID_INPUT");
            values.push_back(std::strtod(token.c_str(), nullptr));
        }
    } catch (const std::exception&) {
        std::cout << "ERROR INVALID_INPUT\n";
        return;
    }
    try {
        const auto result = theorems::calculate(mode, values);
        std::cout << "OK";
        for (double value : result) std::cout << ' ' << std::setprecision(15) << value;
        std::cout << '\n';
    } catch (const std::exception& error) {
        std::cout << "ERROR " << error.what() << '\n';
    }
}

int main(int argc, char* argv[]) {
    if (argc > 1) {
        std::string line = argv[1];
        for (int i = 2; i < argc; ++i) line += std::string(" ") + argv[i];
        run_line(line);
    } else {
        for (std::string line; std::getline(std::cin, line);) run_line(line);
    }
}
