import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Globe, BarChart3, Map, TrendingUp } from "lucide-react";

import AllCountriesList from "./AllCountriesList";
import CountryStatistics from "./CountryStatistics";
import MajorCountriesStatistics from "./MajorCountriesStatistics";
import EuropeanPowers from "./EuropeanPowers";
import ComparativeAnalysis from "./ComparativeAnalysis";
import AfricaStatistics from "./AfricaStatistics";
import AsiaStatistics from "./AsiaStatistics";
import EuropeStatistics from "./EuropeStatistics";
import AmericasStatistics from "./AmericasStatistics";
import OceaniaStatistics from "./OceaniaStatistics";

type TabItem = {
  value: string;
  label: string;
};

export default function AppLayout() {
  const [activeTab, setActiveTab] = useState<string>("all-statistics");

  const tabs: TabItem[] = [
    { value: "all-statistics", label: "📊 All Stats" },
    { value: "africa-stats", label: "🌍 Africa (54)" },
    { value: "asia-stats", label: "🌏 Asia (48)" },
    { value: "europe-stats", label: "🌍 Europe (44)" },
    { value: "americas-stats", label: "🌎 Americas (35)" },
    { value: "oceania-stats", label: "🏝️ Oceania (14)" },
    { value: "major-economies", label: "💰 Major" },
    { value: "comparison", label: "📈 Compare" },
    { value: "european-powers", label: "🇪🇺 EU Powers" },
    { value: "north-america", label: "🇺🇸 NA Stats" },
    { value: "all-countries", label: "🗺️ List View" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 w-full overflow-x-hidden">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50 w-full">
        <div className="w-full max-w-full px-2 xs:px-3 sm:px-4 py-3 sm:py-4 md:py-6 mx-auto">
          <div className="text-center w-full">
            {/* Title */}
            <h1 className="text-sm xs:text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold 
                bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent 
                mb-1 sm:mb-2 flex flex-col xs:flex-row items-center justify-center gap-1 xs:gap-2 sm:gap-3"
            >
              <Globe className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" />
              <span className="break-words px-1 text-sm xs:text-base sm:text-xl md:text-2xl lg:text-3xl">
                Global Development Intelligence
              </span>
              <BarChart3 className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-purple-600 flex-shrink-0" />
            </h1>

            <p className="text-muted-foreground text-xs xs:text-sm sm:text-base md:text-lg px-1 xs:px-2 break-words">
              Comprehensive statistics for all 195 countries across 5 continents
            </p>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-1 xs:gap-2 sm:gap-3 md:gap-4 mt-2 sm:mt-3 md:mt-4 w-full">
              <Badge variant="outline" className="px-2 xs:px-3 py-0.5 xs:py-1 text-xs sm:text-sm whitespace-nowrap">
                <Map className="w-2.5 h-2.5 xs:w-3 xs:h-3 mr-1 flex-shrink-0" />
                195 Countries
              </Badge>

              <Badge variant="outline" className="px-2 xs:px-3 py-0.5 xs:py-1 text-xs sm:text-sm whitespace-nowrap">
                <TrendingUp className="w-2.5 h-2.5 xs:w-3 xs:h-3 mr-1 flex-shrink-0" />
                5 Continents
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="w-full max-w-full px-2 xs:px-3 sm:px-4 py-4 sm:py-6 md:py-8 mx-auto">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v)} className="space-y-4 sm:space-y-6 w-full">

          {/* TABS LIST — FULLY RESPONSIVE WITH HORIZONTAL SCROLL */}
          <div className="w-full overflow-x-auto pb-2">
            <TabsList
              className="
                flex flex-nowrap
                justify-start
                gap-1 xs:gap-2
                w-max
                px-1 xs:px-2 py-2
                min-w-full
              "
            >
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="
                    text-[10px] xs:text-xs font-semibold
                    whitespace-nowrap
                    px-2 xs:px-3 py-1.5 xs:py-2
                    min-w-[60px] xs:min-w-[70px] sm:min-w-[80px]
                    text-center
                    flex-shrink-0
                  "
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* ALL STATS */}
          <TabsContent value="all-statistics" className="space-y-4 sm:space-y-6 w-full">
            <div className="text-center mb-4 sm:mb-6 md:mb-8 px-1 xs:px-2 pt-2 sm:pt-4 w-full">
              <h2 className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-bold break-words">
                Complete Global Statistics Dashboard
              </h2>
              <p className="text-xs text-gray-600 hidden sm:block break-words">
                Select a continent tab above to view detailed statistics
              </p>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6 w-full">

              {/* AFRICA */}
              <Card
                className="hover:shadow-lg transition-all cursor-pointer w-full max-w-full"
                onClick={() => setActiveTab("africa-stats")}
              >
                <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 p-3 xs:p-4 sm:p-6">
                  <CardTitle className="text-base xs:text-lg sm:text-xl break-words">🌍 Africa</CardTitle>
                </CardHeader>
                <CardContent className="pt-3 xs:pt-4 p-3 xs:p-4 sm:p-6">
                  <div className="flex justify-between text-xs xs:text-sm sm:text-base">
                    <span className="break-words">Total Countries:</span>
                    <Badge className="text-xs flex-shrink-0">54</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* ASIA */}
              <Card
                className="hover:shadow-lg transition-all cursor-pointer w-full max-w-full"
                onClick={() => setActiveTab("asia-stats")}
              >
                <CardHeader className="bg-gradient-to-r from-yellow-100 to-orange-100 p-3 xs:p-4 sm:p-6">
                  <CardTitle className="text-base xs:text-lg sm:text-xl break-words">🌏 Asia</CardTitle>
                </CardHeader>
                <CardContent className="pt-3 xs:pt-4 p-3 xs:p-4 sm:p-6">
                  <div className="flex justify-between text-xs xs:text-sm sm:text-base">
                    <span className="break-words">Total Countries:</span>
                    <Badge className="text-xs flex-shrink-0">48</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* EUROPE */}
              <Card
                className="hover:shadow-lg transition-all cursor-pointer w-full max-w-full"
                onClick={() => setActiveTab("europe-stats")}
              >
                <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-100 p-3 xs:p-4 sm:p-6">
                  <CardTitle className="text-base xs:text-lg sm:text-xl break-words">🌍 Europe</CardTitle>
                </CardHeader>
                <CardContent className="pt-3 xs:pt-4 p-3 xs:p-4 sm:p-6">
                  <div className="flex justify-between text-xs xs:text-sm sm:text-base">
                    <span className="break-words">Total Countries:</span>
                    <Badge className="text-xs flex-shrink-0">44</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* AMERICAS */}
              <Card
                className="hover:shadow-lg transition-all cursor-pointer w-full max-w-full"
                onClick={() => setActiveTab("americas-stats")}
              >
                <CardHeader className="bg-gradient-to-r from-green-100 to-teal-100 p-3 xs:p-4 sm:p-6">
                  <CardTitle className="text-base xs:text-lg sm:text-xl break-words">🌎 Americas</CardTitle>
                </CardHeader>
                <CardContent className="pt-3 xs:pt-4 p-3 xs:p-4 sm:p-6">
                  <div className="flex justify-between text-xs xs:text-sm sm:text-base">
                    <span className="break-words">Total Countries:</span>
                    <Badge className="text-xs flex-shrink-0">35</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* OCEANIA */}
              <Card
                className="hover:shadow-lg transition-all cursor-pointer w-full max-w-full"
                onClick={() => setActiveTab("oceania-stats")}
              >
                <CardHeader className="bg-gradient-to-r from-cyan-100 to-blue-100 p-3 xs:p-4 sm:p-6">
                  <CardTitle className="text-base xs:text-lg sm:text-xl break-words">🏝️ Oceania</CardTitle>
                </CardHeader>
                <CardContent className="pt-3 xs:pt-4 p-3 xs:p-4 sm:p-6">
                  <div className="flex justify-between text-xs xs:text-sm sm:text-base">
                    <span className="break-words">Total Countries:</span>
                    <Badge className="text-xs flex-shrink-0">14</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* TOTAL */}
              <Card className="hover:shadow-lg transition-all w-full max-w-full">
                <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100 p-3 xs:p-4 sm:p-6">
                  <CardTitle className="text-base xs:text-lg sm:text-xl break-words">📊 Total Statistics</CardTitle>
                </CardHeader>
                <CardContent className="pt-3 xs:pt-4 p-3 xs:p-4 sm:p-6">
                  <div className="flex justify-between text-xs xs:text-sm sm:text-base">
                    <span className="break-words">Total Countries:</span>
                    <Badge variant="outline" className="font-bold text-xs flex-shrink-0">195</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* CONTINENT TABS */}
          <TabsContent value="africa-stats" className="w-full">
            <AfricaStatistics />
          </TabsContent>

          <TabsContent value="asia-stats" className="w-full">
            <AsiaStatistics />
          </TabsContent>

          <TabsContent value="europe-stats" className="w-full">
            <EuropeStatistics />
          </TabsContent>

          <TabsContent value="americas-stats" className="w-full">
            <AmericasStatistics />
          </TabsContent>

          <TabsContent value="oceania-stats" className="w-full">
            <OceaniaStatistics />
          </TabsContent>

          <TabsContent value="major-economies" className="w-full">
            <MajorCountriesStatistics />
          </TabsContent>

          <TabsContent value="comparison" className="w-full">
            <ComparativeAnalysis />
          </TabsContent>

          <TabsContent value="european-powers" className="w-full">
            <EuropeanPowers />
          </TabsContent>

          <TabsContent value="north-america" className="w-full">
            <CountryStatistics country="United States" />
          </TabsContent>

          <TabsContent value="all-countries" className="w-full">
            <AllCountriesList />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}